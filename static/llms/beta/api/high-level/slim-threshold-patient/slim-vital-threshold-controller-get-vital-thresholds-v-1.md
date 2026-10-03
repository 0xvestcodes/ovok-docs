---
title: "Get patient vital thresholds"
sidebar_label: "Get patient vital thresholds"
description: "The thresholds Signals holds for this resident on vitals other than heart rate, respiratory rate, out-of-bed and sleep, which the `/v1/slim/threshold` and `/v2/"
---

# Get patient vital thresholds

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/slim/threshold/patient/{patientId}/vitals"}</code></div>
</div>

<ApiBase inline={false} />

</div>

The thresholds Signals holds for this resident on vitals other than heart rate, respiratory rate, out-of-bed and sleep, which the `/v1/slim/threshold` and `/v2/slim/threshold` routes own.


## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `patientId` | path | `string` | **yes** |  |



## Responses

| Code | Description |
| --- | --- |
| `200` | Vital thresholds retrieved from Signals. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `VitalThresholdListDto` (`application/json`)

- `vitals`: `object[]` **(required)**
  - `code`: `string` **(required)** — The vital code the threshold applies to, as the device sends it (e.g. LOINC 59408-5).
  - `min`: `number` **(required)**
  - `max`: `number` **(required)**
  - `version`: `number` **(required)** — The trigger version Signals holds.
  - `updatedAt`: `string` **(required)** — When Signals last changed the trigger.
