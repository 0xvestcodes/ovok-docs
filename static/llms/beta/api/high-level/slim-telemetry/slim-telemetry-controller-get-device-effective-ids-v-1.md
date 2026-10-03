---
title: "Effective observation IDs (single device)"
sidebar_label: "Effective observation IDs (single device)"
description: "Effective observation IDs for one device."
---

# Effective observation IDs (single device)

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/slim/telemetry/{deviceId}/effectiveIds"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Effective observation IDs for one device.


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


### `200` → `SlimEffectiveIdsResponseDto` (`application/json`)

- `heartRate`: `string` **(required)**
- `respiratoryRate`: `string` **(required)**
- `sleepStatus`: `string` **(required)**
- `presenceStatus`: `string` **(required)**
