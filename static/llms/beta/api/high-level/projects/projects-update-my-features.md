---
title: "Update current project features"
sidebar_label: "Update current project features"
description: "Replaces the FHIR Project.features array on the caller's current project. Idempotent set-write, not a merge. Values are validated against the 11-value FHIR enum"
---

# Update current project features

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method patch">PATCH</span> <code className="endpoint-hero__path">{"/v1/projects/me/features"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Replaces the FHIR Project.features array on the caller's current project. Idempotent set-write, not a merge. Values are validated against the 11-value FHIR enum. Uses optimistic concurrency via meta.versionId — returns 409 on conflict.



## Request body

**Content-Type:** `application/json`

- `features`: `array` **(required)**


## Responses

| Code | Description |
| --- | --- |
| `200` | The updated features on the caller's current project. |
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
