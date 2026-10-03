---
title: "Redis healthcheck"
sidebar_label: "Redis healthcheck"
description: "Pings the Redis instance and returns whether it is reachable."
---

# Redis healthcheck

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/redis"}</code></div>
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/_health/redis"}</code></div>
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/healthcheck/redis"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Pings the Redis instance and returns whether it is reachable.




## Responses

| Code | Description |
| --- | --- |
| `200` | Redis health status. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |
