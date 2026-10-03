---
title: "One Signals raw alert"
sidebar_label: "One Signals raw alert"
description: "One individual alert. 404 when it isn't this project's, or the caller can't read its resident."
---

# One Signals raw alert

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/signals/raw-alerts/{alertId}"}</code></div>
</div>

<ApiBase inline={false} />

</div>

One individual alert. 404 when it isn't this project's, or the caller can't read its resident.


## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `alertId` | path | `string` | **yes** |  |



## Responses

| Code | Description |
| --- | --- |
| `200` | Success. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `SignalsRawAlertResponseDto` (`application/json`)

- `id`: `string` **(required)**
- `patientId`: `string` **(required)**
- `signalsPatientId`: `string` **(required)**
- `code`: `string` **(required)**
- `reason`: `string` **(required)**
- `valueNumber`: `number` **(required)**
- `valueString`: `string` **(required)**
- `message`: `string` **(required)**
- `observationId`: `string` **(required)**
- `triggerCode`: `string` **(required)**
- `triggerVersion`: `number` **(required)**
- `status`: `string` **(required)**
- `createdAt`: `string` **(required)**
- `resolvedAt`: `string` **(required)**
- `acknowledgedAt`: `string` **(required)**
- `acknowledgedBy`: `string` **(required)**
- `acknowledgedActor`: `object` **(required)**
  - `reference`: `string` **(required)**
  - `display`: `string` **(required)**

_Additional properties allowed._
