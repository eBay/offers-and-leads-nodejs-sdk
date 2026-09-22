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

import { ClassifiedLeadsClient } from "./clients/rest/index.js";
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
  graphQLBaseUrl: "https://api.ebay.com/graphql",
};

const ALLOWED_HOSTS: readonly string[] = [
  "api.ebay.com",
  "api.sandbox.ebay.com",
  "apim.ebay.com",
  "apim.sandbox.ebay.com",
  "apiz.ebay.com",
  "apiz.sandbox.ebay.com",
  "graphqlapi.sandbox.ebay.com",
];

function validateUrl(url: string, allowedHosts: readonly string[]): void {
  let host: string;
  try {
    host = new URL(url).hostname;
  } catch (error) {
    throw new Error(`Invalid URL format: ${url}`, { cause: error });
  }
  if (!allowedHosts.includes(host)) {
    throw new Error(`Invalid host: ${host}. Must be one of: ${allowedHosts.join(", ")}`);
  }
}

/** Main facade for the Offers and Leads SDK. */
export class OffersAndLeadsClient {
  readonly classifiedLeads: ClassifiedLeadsClient;
  readonly graphql: OffersGraphQLClient;

  constructor(config?: OffersAndLeadsConfiguration) {
    const merged: Required<OffersAndLeadsConfiguration> = { ...DEFAULT_CONFIG, ...config };
    const allowedHosts = [...ALLOWED_HOSTS, ...merged.allowedHosts];
    validateUrl(merged.classifiedLeadsBaseUrl, allowedHosts);
    validateUrl(merged.graphQLBaseUrl, allowedHosts);
    const auth = new KiotaAuthProvider(merged);
    this.classifiedLeads = new ClassifiedLeadsClient(merged, auth);
    this.graphql = new OffersGraphQLClient(new DynamicGraphQLClient(merged), merged);
  }

  /**
   * Releases held resources. fetch-based clients keep no connection pool, so this is a
   * no-op; it exists so callers can share lifecycle code with the Java and Python SDKs.
   */
  async close(): Promise<void> {
    return Promise.resolve();
  }
}
