---
title: "Application healthcheck (liveness)"
sidebar_label: "Application healthcheck (liveness)"
description: "`ok` is true only when Redis and Medplum both answer inside the probe timeout; email is not checked and never gates `ok`. The HTTP status is 200 even while a de"
---

# Application healthcheck (liveness)

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/"}</code></div>
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/_health"}</code></div>
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/healthcheck"}</code></div>
</div>

<ApiBase inline={false} />

</div>

`ok` is true only when Redis and Medplum both answer inside the probe timeout; email is not checked and never gates `ok`. The HTTP status is 200 even while a dependency is down — this handler also answers `/` and `/_health`, which gate container liveness, and a non-2xx there restarts a degraded backend instead of reporting it. A monitor must read `ok` / `dependencies` from the body, or poll `/healthcheck/ready`, which does return 503.




## Responses

| Code | Description |
| --- | --- |
| `200` | Healthcheck result. Always HTTP 200. |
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
