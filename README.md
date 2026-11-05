# Offers and Leads Node.js SDK

TypeScript client for eBay classified leads and related GraphQL operations.

## Requirements

- Node.js 18 or later
- An eBay user access token for the APIs you call

## Installation

From a checkout of this repository:

```bash
npm install
npm run build
```

## Usage

```typescript
import { OffersAndLeadsClient } from "@ebay/offers-and-leads-nodejs-sdk";

const client = new OffersAndLeadsClient({
  accessToken: process.env.EBAY_ACCESS_TOKEN,
});
```

The facade exposes `client.classifiedLeads`, `client.graphql`. Pass the token at runtime. Do not commit it.

## Support

Questions and defects can be reported through this repository's issue tracker.

## License

This project is licensed under the Apache License, Version 2.0. See [LICENSE](LICENSE).
