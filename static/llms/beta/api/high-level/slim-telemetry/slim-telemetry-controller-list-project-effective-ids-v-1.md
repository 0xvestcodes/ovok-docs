---
title: "Project effective observation IDs"
sidebar_label: "Project effective observation IDs"
description: "Map of effective observation IDs per device for the caller's project."
---

# Project effective observation IDs

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/slim/telemetry/effectiveIds"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Map of effective observation IDs per device for the caller's project.




## Responses

| Code | Description |
| --- | --- |
| `200` | Success. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `SlimEffectiveIdsMapResponseDto` (`application/json`)

`object`
