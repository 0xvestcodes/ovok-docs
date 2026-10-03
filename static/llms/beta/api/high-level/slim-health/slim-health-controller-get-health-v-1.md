---
title: "Get Slim health status"
sidebar_label: "Get Slim health status"
description: "Returns aggregated health metrics for the Slim backend including Medplum server stats, Redis status, and ingest pipeline gauges. No authentication required."
---

# Get Slim health status

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/slim/health"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Returns aggregated health metrics for the Slim backend including Medplum server stats, Redis status, and ingest pipeline gauges. No authentication required.




## Responses

| Code | Description |
| --- | --- |
| `200` | Slim health status retrieved successfully. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |
