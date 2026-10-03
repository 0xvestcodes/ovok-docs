---
title: "Attach a plan"
sidebar_label: "Attach a plan"
description: "Attach a plan to the caller's project. Non-free tiers create or update the caller's Stripe subscription (with `create_prorations` on tier switches and a 14-day "
---

# Attach a plan

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method post">POST</span> <code className="endpoint-hero__path">{"/v1/payment/attach-plan"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Attach a plan to the caller's project. Non-free tiers create or update the caller's Stripe subscription (with `create_prorations` on tier switches and a 14-day trial on the first CREATE per customer). The `free` tier cancels the existing subscription at period end. Returns 503 when Stripe is disabled or the target tier has no configured price id, and 409 when the caller's project has no Stripe customer yet.



## Request body

**Content-Type:** `application/json`

- `tier`: `string` **(required)**


## Responses

| Code | Description |
| --- | --- |
| `200` | The subscription after the plan change, or `null` on free-tier no-op. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `AttachPlanResponseDto` (`application/json`)

The subscription after the plan change, or `null` when the caller had no subscription and requested the free tier (no-op).

- `subscription`: `—` **(required)** — Current Stripe subscription for the caller's project. When STRIPE_API_KEY is unset the response is &#123; mode: "internal" &#125;; when Stripe is configured but no customer/subscription exists the response is the empty stripe-mode shape (id=null, items=[]).
