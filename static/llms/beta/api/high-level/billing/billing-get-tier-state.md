---
title: "Get tier catalog + current tier"
sidebar_label: "Get tier catalog + current tier"
description: "Returns the static tier catalog and (when Stripe is configured) the caller's current tier resolved from their active subscription's product id. `currentUsage` i"
---

# Get tier catalog + current tier

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/payment/tiers"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Returns the static tier catalog and (when Stripe is configured) the caller's current tier resolved from their active subscription's product id. `currentUsage` is stubbed at 0 in S-BILL-1; S-BILL-2 wires the meter read behind this field.




## Responses

| Code | Description |
| --- | --- |
| `200` | Tier catalog, current tier, and current usage. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `TierStateResponseDto` (`application/json`)

The tier catalog (static, not Stripe-derived) plus the caller's current tier (derived from the active subscription's product id) and current usage. `mode` is `stripe` iff STRIPE_API_KEY is set.

- `tiers`: `object[]` **(required)**
  - `name`: `string` **(required)**
  - `label`: `string` **(required)**
  - `description`: `string` **(required)**
  - `monthlyIncludedRequests`: `number` **(required)**
  - `hardCap`: `boolean` **(required)**
  - `selfServe`: `boolean` **(required)**
  - `displayFlatFee`: `string` **(required)**
  - `displayOverage`: `string` **(required)**
- `mode`: `string` **(required)**
- `currentTier`: `string` **(required)**
- `currentUsage`: `number` **(required)**
