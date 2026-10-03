---
title: "Create a Stripe Billing Portal session"
sidebar_label: "Create a Stripe Billing Portal session"
description: "Creates a Stripe Billing Portal session for the caller's project and returns `{ url }`. The console redirects the user to the returned URL. `returnUrl` (optiona"
---

# Create a Stripe Billing Portal session

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method post">POST</span> <code className="endpoint-hero__path">{"/v1/payment/customer-portal"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Creates a Stripe Billing Portal session for the caller's project and returns `{ url }`. The console redirects the user to the returned URL. `returnUrl` (optional) is where Stripe sends the user after they finish; when omitted the server falls back to the landing-page origin + `/billing`, then to `https://console.actimi.com/billing`. Returns 503 when Stripe is disabled and 409 when the project has no Stripe customer.



## Request body

**Content-Type:** `application/json`

- `returnUrl`: `string`


## Responses

| Code | Description |
| --- | --- |
| `200` | &#123; url &#125; — the Stripe-hosted portal URL. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `PortalSessionResponseDto` (`application/json`)

- `url`: `string` **(required)**
