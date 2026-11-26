// Copyright 2026 eBay Inc.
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

import { assertTrustedUrl } from "./configuration/allowedHosts.js";
import { ClassifiedLeadsClient, NegotiationClient } from "./clients/rest/index.js";
import { KiotaAuthProvider } from "./configuration/kiotaAuthProvider.js";
import { RequestOptions } from "./configuration/requestOptions.js";
import type { OffersAndLeadsConfiguration } from "./configuration/offersAndLeadsConfiguration.js";
import { DynamicGraphQLClient } from "./clients/graphql/dynamicGraphQLClient.js";
import { OffersGraphQLClient } from "./clients/graphql/offersGraphQLClient.js";

const DEFAULT_CONFIG: Required<OffersAndLeadsConfiguration> = {
  accessToken: "",
  allowedHosts: [],
  defaultRequestOptions: new RequestOptions(),
  classifiedLeadsBaseUrl: "https://apiz.ebay.com/sell/leads/v1",
  negotiationBaseUrl: "https://api.ebay.com/sell/negotiation/v1",
  graphQLBaseUrl: "https://api.ebay.com/graphql",
};

/** Main facade for the Offers and Leads SDK. */
export class OffersAndLeadsClient {
  readonly classifiedLeads: ClassifiedLeadsClient;
  readonly negotiation: NegotiationClient;
  readonly graphql: OffersGraphQLClient;

  constructor(config?: OffersAndLeadsConfiguration) {
    const { accessToken: providedToken, ...configWithoutToken } = config ?? {};
    const merged: Required<OffersAndLeadsConfiguration> = {
      ...DEFAULT_CONFIG,
      ...configWithoutToken,
    };
    Object.defineProperty(merged, "accessToken", {
      value: providedToken ?? "",
      enumerable: false,
      writable: true,
      configurable: true,
    });
    Object.defineProperty(merged, "toJSON", {
      enumerable: false,
      value: () => {
        const safe: Record<string, unknown> = {};
        for (const key of Object.keys(merged)) {
          if (key !== "accessToken") {
            safe[key] = merged[key as keyof typeof merged];
          }
        }
        return safe;
      },
    });
    assertTrustedUrl(merged.classifiedLeadsBaseUrl, merged.allowedHosts);
    assertTrustedUrl(merged.negotiationBaseUrl, merged.allowedHosts);
    assertTrustedUrl(merged.graphQLBaseUrl, merged.allowedHosts);
    const auth = new KiotaAuthProvider(merged);
    this.classifiedLeads = new ClassifiedLeadsClient(merged, auth);
    this.negotiation = new NegotiationClient(merged, auth);
    this.graphql = new OffersGraphQLClient(new DynamicGraphQLClient(merged), merged);
  }
}
