---
title: "List card payment methods"
sidebar_label: "List card payment methods"
description: "Card payment methods on the caller's Stripe customer. Empty array when Stripe is disabled or no customer id is on the Project."
---

# List card payment methods

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/payment/payment-methods"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Card payment methods on the caller's Stripe customer. Empty array when Stripe is disabled or no customer id is on the Project.




## Responses

| Code | Description |
| --- | --- |
| `200` | Card payment methods. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `BillingPaymentMethodListDto` (`application/json`)

Card payment methods on file for the caller's Stripe customer. Empty array when STRIPE_API_KEY is unset or the project has no Stripe customer id yet.

Array of `object`:

- `id`: `string` **(required)**
- `brand`: `string` **(required)**
- `last4`: `string` **(required)**
- `expMonth`: `number` **(required)**
- `expYear`: `number` **(required)**
- `isDefault`: `boolean` **(required)**
