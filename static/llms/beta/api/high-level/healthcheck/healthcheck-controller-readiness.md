---
title: "Application readiness"
sidebar_label: "Application readiness"
description: "Same body and same bounded dependency probes as the root healthcheck, but answers HTTP 503 when `ok` is false and 200 when it is true. Use this for an alert tha"
---

# Application readiness

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/ready"}</code></div>
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/_health/ready"}</code></div>
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/healthcheck/ready"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Same body and same bounded dependency probes as the root healthcheck, but answers HTTP 503 when `ok` is false and 200 when it is true. Use this for an alert that pages on HTTP status; do NOT point a container-liveness probe at it.




## Responses

| Code | Description |
| --- | --- |
| `200` | Healthcheck result, HTTP 200 when healthy and 503 when a dependency is down. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `OvokHealthcheckResponseDto` (`application/json`)

- `ok`: `boolean` **(required)** — True only when Redis and Medplum in `dependencies` answered inside the probe timeout. The HTTP status stays 200 either way — read this field, not the status code.
- `dependencies`: `object` **(required)** — Per-dependency probe verdicts. Always present, so a monitor can name the failing dependency.
- `version`: `object`
- `buildEnv`: `object`
- `commitHash`: `object`
- `buildDate`: `object`
- `runningSince`: `object`
