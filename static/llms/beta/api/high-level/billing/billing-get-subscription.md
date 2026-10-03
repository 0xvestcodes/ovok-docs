---
title: "Get current Stripe subscription"
sidebar_label: "Get current Stripe subscription"
description: "Returns the current Stripe subscription for the caller's project. When STRIPE_API_KEY is unset the response is { mode: \"internal\" }. When Stripe is configured b"
---

# Get current Stripe subscription

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/payment/subscription"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Returns the current Stripe subscription for the caller's project. When STRIPE_API_KEY is unset the response is &#123; mode: "internal" &#125;. When Stripe is configured but no customer / subscription exists the response is the empty stripe-mode shape (id=null, items=[]).




## Responses

| Code | Description |
| --- | --- |
| `200` | The caller's current subscription, or an honest empty shape. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `BillingSubscriptionDto` (`application/json`)

Current Stripe subscription for the caller's project. When STRIPE_API_KEY is unset the response is &#123; mode: "internal" &#125;; when Stripe is configured but no customer/subscription exists the response is the empty stripe-mode shape (id=null, items=[]).
