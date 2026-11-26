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
} from "../../generated/negotiation/client/index.js";
import {
  findEligibleItems,
  sendOfferToInterestedBuyers,
  type FindEligibleItemsData,
  type SendOfferToInterestedBuyersData,
} from "../../generated/negotiation/index.js";

/** Typed negotiation REST wrapper. One method per operationId over the generated hey-api client. */
export class NegotiationClient extends GeneratedRestClient<HeyApiClient> {
  constructor(config: OffersAndLeadsConfiguration, auth: KiotaAuthProvider) {
    const baseUrl = config.negotiationBaseUrl ?? "https://api.ebay.com/sell/negotiation/v1";
    assertTrustedUrl(baseUrl, config.allowedHosts);
    super(createHeyApiClient(createHeyApiConfig({ baseUrl })), auth, config, baseUrl);
  }

  async findEligibleItems(
    xEbayCMarketplaceId: NonNullable<FindEligibleItemsData["headers"]>["X-EBAY-C-MARKETPLACE-ID"],
    query?: FindEligibleItemsData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      findEligibleItems({
        client: this.client,
        throwOnError: true,
        query,
        headers: { ...this.headers(accessToken, requestOptions), "X-EBAY-C-MARKETPLACE-ID": xEbayCMarketplaceId },
      })
    );
  }

  async sendOfferToInterestedBuyers(
    body: SendOfferToInterestedBuyersData["body"],
    xEbayCMarketplaceId: NonNullable<SendOfferToInterestedBuyersData["headers"]>["X-EBAY-C-MARKETPLACE-ID"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      sendOfferToInterestedBuyers({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json", "X-EBAY-C-MARKETPLACE-ID": xEbayCMarketplaceId },
      })
    );
  }
}
