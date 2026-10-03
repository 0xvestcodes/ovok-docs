---
title: "How many Signals triggers carry the project stamp"
sidebar_label: "How many Signals triggers carry the project stamp"
description: "Proxies GET /api/trigger/coverage for the caller's own project; `project` may be omitted, and naming any other project is refused with 403. Pass the same `type`"
---

# How many Signals triggers carry the project stamp

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/signals/config/coverage"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Proxies GET /api/trigger/coverage for the caller's own project; `project` may be omitted, and naming any other project is refused with 403. Pass the same `type` and `codes` an org-wide push would use — a trigger can carry the project and still miss a narrower pattern, so "is stamped" and "would be reached" are different questions.

The population counted is THIS project, not the whole Signals tenant. `matched` is what to reconcile against the number of residents the project expects on the org band; `unmatched` is the rest of the project the push will not touch — the individually-banded residents plus anything still unstamped. Pass `scope` (JSON) to narrow the population further.

Returns `known: false` when Signals cannot answer, which includes a Signals old enough not to have the route. That is NOT the same as `unmatched: 0` and must never be read as one.


## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `type` | query | `string` | **yes** |  |
| `codes` | query | `string` | **yes** |  |



## Responses

| Code | Description |
| --- | --- |
| `200` | Success. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |
