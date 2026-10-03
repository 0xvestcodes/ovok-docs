---
title: "GET /telemetry-state/{deviceId}"
sidebar_label: "GET /telemetry-state/{deviceId}"
description: "GET /telemetry-state/{deviceId}"
---

# GET /telemetry-state/&#123;deviceId&#125;

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/telemetry-state/{deviceId}"}</code></div>
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/_health/telemetry-state/{deviceId}"}</code></div>
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/healthcheck/telemetry-state/{deviceId}"}</code></div>
</div>

<ApiBase inline={false} />

</div>


## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `deviceId` | path | `string` | **yes** |  |



## Responses

| Code | Description |
| --- | --- |
| `200` | Success. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |
