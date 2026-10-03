---
title: "Set a patient vital threshold"
sidebar_label: "Set a patient vital threshold"
description: "Replaces the Signals trigger for one vital code on this resident. Codes the `/v1/slim/threshold` and `/v2/slim/threshold` routes own are refused."
---

# Set a patient vital threshold

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method put">PUT</span> <code className="endpoint-hero__path">{"/v1/slim/threshold/patient/{patientId}/vitals/{code}"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Replaces the Signals trigger for one vital code on this resident. Codes the `/v1/slim/threshold` and `/v2/slim/threshold` routes own are refused.


## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `patientId` | path | `string` | **yes** |  |
| `code` | path | `string` | **yes** |  |


## Request body

**Content-Type:** `application/json`

- `min`: `number` **(required)** — Alert when a reading falls below this value; null for no lower bound.
- `max`: `number` **(required)** — Alert when a reading rises above this value; null for no upper bound.


## Responses

| Code | Description |
| --- | --- |
| `200` | Signals confirmed the threshold. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `VitalThresholdDto` (`application/json`)

- `code`: `string` **(required)** — The vital code the threshold applies to, as the device sends it (e.g. LOINC 59408-5).
- `min`: `number` **(required)**
- `max`: `number` **(required)**
