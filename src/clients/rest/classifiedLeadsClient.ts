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

import { GeneratedRestClient } from "./generatedRestClient.js";
import { assertTrustedUrl } from "../../configuration/allowedHosts.js";
import type { KiotaAuthProvider } from "../../configuration/kiotaAuthProvider.js";
import type { RequestOptions } from "../../configuration/requestOptions.js";
import type { OffersAndLeadsConfiguration } from "../../configuration/offersAndLeadsConfiguration.js";
import {
  createClient as createHeyApiClient,
  createConfig as createHeyApiConfig,
  type Client as HeyApiClient,
} from "../../generated/classified-leads/client/index.js";
import {
  getAllClassifiedLeads,
  getClassifiedLeadsByItemId,
  type GetAllClassifiedLeadsData,
  type GetClassifiedLeadsByItemIdData,
} from "../../generated/classified-leads/index.js";

/** Typed classified-leads REST wrapper. One method per operationId over the generated hey-api client. */
export class ClassifiedLeadsClient extends GeneratedRestClient<HeyApiClient> {
  constructor(config: OffersAndLeadsConfiguration, auth: KiotaAuthProvider) {
    const baseUrl = config.classifiedLeadsBaseUrl ?? "https://apiz.ebay.com/sell/leads/v1";
    assertTrustedUrl(baseUrl, config.allowedHosts);
    super(createHeyApiClient(createHeyApiConfig({ baseUrl })), auth, config, baseUrl);
  }

  async getAllClassifiedLeads(
    acceptEncoding?: NonNullable<GetAllClassifiedLeadsData["headers"]>["Accept-Encoding"],
    query?: GetAllClassifiedLeadsData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getAllClassifiedLeads({
        client: this.client,
        throwOnError: true,
        query,
        headers: { ...this.headers(accessToken, requestOptions), ...(acceptEncoding === undefined ? {} : { "Accept-Encoding": acceptEncoding }) },
      })
    );
  }

  async getClassifiedLeadsByItemId(
    itemId: NonNullable<GetClassifiedLeadsByItemIdData["path"]>["itemId"],
    acceptEncoding?: NonNullable<GetClassifiedLeadsByItemIdData["headers"]>["Accept-Encoding"],
    query?: GetClassifiedLeadsByItemIdData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getClassifiedLeadsByItemId({
        client: this.client,
        throwOnError: true,
        path: { itemId },
        query,
        headers: { ...this.headers(accessToken, requestOptions), ...(acceptEncoding === undefined ? {} : { "Accept-Encoding": acceptEncoding }) },
      })
    );
  }
}
