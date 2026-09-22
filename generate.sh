#!/usr/bin/env bash

# Copyright 2026 eBay Inc.
#
# Licensed under the Apache License, Version 2.0 (the "License");
# you may not use this file except in compliance with the License.
# You may obtain a copy of the License at
#
#     http://www.apache.org/licenses/LICENSE-2.0
#
# Unless required by applicable law or agreed to in writing, software
# distributed under the License is distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
# See the License for the specific language governing permissions and
# limitations under the License.

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

echo "Generating Offers and Leads Node.js SDK clients..."
rm -rf src/generated

echo "Generating classified-leads API client..."
npx --yes \
  -p @hey-api/openapi-ts@0.70.0 \
  -p @hey-api/client-fetch@0.13.1 \
  openapi-ts -i specs/openapi/classified-leads.json -o src/generated/classified-leads -c @hey-api/client-fetch

echo "Generating typed GraphQL SDK..."
npx --yes \
  -p @graphql-codegen/cli@7.4.1 \
  -p @graphql-codegen/typescript-operations@6.1.6 \
  -p @graphql-codegen/typescript-graphql-request@7.1.0 \
  graphql-codegen --config codegen.yml

echo "Adding .js extensions to generated relative imports..."
# hey-api and graphql-codegen emit extensionless relative specifiers, which NodeNext rejects.
node --input-type=module -e '
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
const pattern = /(from\s+["\x27])(\.{1,2}\/[^"\x27]*?)(?<!\.js)(["\x27])/g;
for (const file of walk("src/generated").filter((name) => name.endsWith(".ts"))) {
  const before = readFileSync(file, "utf8");
  const after = before.replace(pattern, "$1$2.js$3");
  if (after !== before) writeFileSync(file, after);
}
'

echo "Adding license headers to generated files..."
HEADER='// Copyright 2026 eBay Inc.
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.
'
while IFS= read -r file; do
  if ! grep -q "Licensed under the Apache License, Version 2.0" "$file"; then
    printf '%s\n%s' "$HEADER" "$(cat "$file")" > "$file"
  fi
done < <(find src/generated -name '*.ts')

echo "Code generation complete!"
