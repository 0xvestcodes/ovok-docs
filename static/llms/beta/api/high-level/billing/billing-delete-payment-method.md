---
title: "Delete a payment method"
sidebar_label: "Delete a payment method"
description: "Detaches the given payment method from the caller's Stripe customer. IDOR-guarded: the payment method must belong to the caller's customer (otherwise 404). Retu"
---

# Delete a payment method

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method delete">DELETE</span> <code className="endpoint-hero__path">{"/v1/payment/payment-methods/{id}"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Detaches the given payment method from the caller's Stripe customer. IDOR-guarded: the payment method must belong to the caller's customer (otherwise 404). Returns &#123; removed: true, id &#125;.


## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | `string` | **yes** |  |



## Responses

| Code | Description |
| --- | --- |
| `200` | &#123; removed: true, id &#125;. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |
