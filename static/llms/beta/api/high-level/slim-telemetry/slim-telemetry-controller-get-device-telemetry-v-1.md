---
title: "Device telemetry + alerts"
sidebar_label: "Device telemetry + alerts"
description: "Current telemetry + alerts for a single device. FE polls every 5s on the resident detail view (replaces the legacy /patient/:id/current-vitals 60s poll)."
---

# Device telemetry + alerts

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/slim/telemetry/{deviceId}"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Current telemetry + alerts for a single device. FE polls every 5s on the resident detail view (replaces the legacy /patient/:id/current-vitals 60s poll).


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


### `200` → `SlimDeviceTelemetryResponseDto` (`application/json`)

- `deviceId`: `string` **(required)**
- `telemetry`: `object`
  - `active`: `object` **(required)**
  - `effectiveHeartRate`: `object` **(required)**
  - `effectiveRespiratoryRate`: `object` **(required)**
  - `effectiveSleepStatus`: `object` **(required)**
  - `lastMeasurementTime`: `object` **(required)**
  - `lastActivityTime`: `object` **(required)**
  - `name`: `object` **(required)**
  - `effectiveOxygenSaturation`: `object` **(required)**
  - `effectivePulseRate`: `object` **(required)**
  - `effectiveSystolicBloodPressure`: `object` **(required)**
  - `effectiveDiastolicBloodPressure`: `object` **(required)**
  - `effectiveHeartRateVariability`: `object` **(required)**
  - `effectivePerfusionIndex`: `object` **(required)**
  - `effectiveBodyTemperature`: `object` **(required)**
- `alerts`: `object`
  - `heartRate`: `object` **(required)**
  - `respiratoryRate`: `object` **(required)**
  - `outOfBed`: `object` **(required)**
