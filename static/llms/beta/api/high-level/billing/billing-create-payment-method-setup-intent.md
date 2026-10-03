---
title: "Create a payment-method SetupIntent"
sidebar_label: "Create a payment-method SetupIntent"
description: "Creates a Stripe SetupIntent scoped to the caller's Stripe customer and returns `{ clientSecret }`. The console feeds the client secret into `stripe.confirmCard"
---

# Create a payment-method SetupIntent

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method post">POST</span> <code className="endpoint-hero__path">{"/v1/payment/payment-methods/setup-intent"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Creates a Stripe SetupIntent scoped to the caller's Stripe customer and returns `{ clientSecret }`. The console feeds the client secret into `stripe.confirmCardSetup` to attach a new card without the server ever seeing card details. Returns 503 when STRIPE_API_KEY is unset and 404 when the project has no Stripe customer.




## Responses

| Code | Description |
| --- | --- |
| `200` | &#123; clientSecret &#125; for Stripe Elements. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |
