---
title: "Get current project features"
sidebar_label: "Get current project features"
description: "Returns the enabled FHIR Project.features for the caller's current project. Values are passed through verbatim as opaque strings so unknown / future FHIR enum v"
---

# Get current project features

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/projects/me/features"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Returns the enabled FHIR Project.features for the caller's current project. Values are passed through verbatim as opaque strings so unknown / future FHIR enum values do not 500 the console.




## Responses

| Code | Description |
| --- | --- |
| `200` | The features enabled on the caller's current project. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `ProjectFeaturesResponseDto` (`application/json`)

- `features`: `string[]` **(required)**

**Example**

```json
{
  "features": [
    "bots",
    "cron",
    "websocket-subscriptions"
  ]
}
```
