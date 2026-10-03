---
title: "List invoices"
sidebar_label: "List invoices"
description: "Paginated invoice list. `limit` is clamped to [1, 100] (default 10). `startingAfter` is a Stripe cursor. When STRIPE_API_KEY is unset or the project has no Stri"
---

# List invoices

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/payment/invoices"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Paginated invoice list. `limit` is clamped to [1, 100] (default 10). `startingAfter` is a Stripe cursor. When STRIPE_API_KEY is unset or the project has no Stripe customer the response is &#123; mode: "internal", hasMore: false, data: [] &#125;.


## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `limit` | query | `string` | no |  |
| `startingAfter` | query | `string` | no |  |



## Responses

| Code | Description |
| --- | --- |
| `200` | Paginated invoices for the current project. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `BillingInvoiceListResponseDto` (`application/json`)

Paginated invoice list. When STRIPE_API_KEY is unset or no Stripe customer is attached to the project, returns &#123; mode: "internal", hasMore: false, data: [] &#125;.
