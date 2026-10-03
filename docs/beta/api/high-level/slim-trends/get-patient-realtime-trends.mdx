---
title: "Get Patient Realtime Trends Data"
sidebar_label: "Get Patient Realtime Trends Data"
description: "This endpoint returns the same trend data as `GET /v1/slim/trends/graphs`, in the same shape, but read from the resident's Signals readings instead of Medplum O"
---

# Get Patient Realtime Trends Data

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/slim/trends/realtime"}</code></div>
</div>

<ApiBase inline={false} />

</div>

This endpoint returns the same trend data as `GET /v1/slim/trends/graphs`, in the same shape, but read from the resident's Signals readings instead of Medplum Observations. Use it for the recent, live part of a chart.

- The chart covers exactly `[startTime, endTime]`, not the monitoring day `/graphs` snaps to: points and `stats` hold only readings observed inside the window, and a window that crosses 09:00 local returns both sides of it.
- A window of up to 24 hours has 30-second buckets. A longer one has 5-minute buckets, each the mean of its readings, so 14 days is 4,033 buckets. Buckets sit on a UTC-aligned grid; each covers the 30 seconds (or 5 minutes) up to its timestamp, so the last one can be up to one bucket after `endTime`.
- Readings are charted under the resident's current device, with the same device key, threshold/baseline overlay and stats as `/graphs`. Signals readings carry no device, so a resident whose device changed inside the window shows one device key here where `/graphs` shows one per device.
- Every vital the dashboard's telemetry knows can be charted, not only the two `/graphs` serves. Only `heartRate` and `respiratoryRate` carry a threshold/baseline overlay.
- `endTime` must not be earlier than 24 hours ago, `startTime` must not be after `endTime`, and the window may span at most 14 days. A request that breaks one is rejected with `422`, like every query validation on `/graphs`.
- Readings are charted by when they were observed (or, without an observed time, when Signals stored them), including ones that reached Signals late.
- A resident with no assigned device, or no Signals readings in the window, returns every requested graph type empty, and `heartRate` and `respiratoryRate` empty as it always has.
- If Signals cannot be reached, does not answer within 25 seconds, or holds more readings than one request can page through, the request fails with `503 signals_unavailable` rather than a partial or empty chart.

## Parameters

| Parameter   | In      | Description                                                                                    | Example                     |
| ----------- | ------- | ---------------------------------------------------------------------------------------------- | --------------------------- |
| `patientId` | `query` | The Patient FHIR resource ID                                                                   | `c3499c27-2973-0a7f-807e-fb8676a92dcb`        |
| `startTime` | `query` | Start of the window (ISO 8601, UTC)                                                            | `2026-09-27T09:00:00Z`      |
| `endTime`   | `query` | End of the window (ISO 8601, UTC); not earlier than 24 hours ago                               | `2026-09-28T09:00:00Z`      |
| `graphType` | `query` | Comma-separated list of graph types to retrieve (see [Graph types](#graph-types))                | `heartRate,respiratoryRate` |

## Graph types

Each type charts every Signals reading recorded under one of its codes. The names are the dashboard telemetry's, so
pulse rate by pulse oximetry is `pulseRate`, as `effectivePulseRate` is, and never part of `heartRate`.

| `graphType`              | Codes                                                            |
| ------------------------ | ---------------------------------------------------------------- |
| `heartRate`              | `8867-4`, `43149-4`                                              |
| `respiratoryRate`        | `9279-1`                                                         |
| `oxygenSaturation`       | `59408-5`, `2708-6`                                              |
| `pulseRate`              | `8889-8` (heart rate by pulse oximetry)                          |
| `perfusionIndex`         | `61006-3`, `PI` (Kinderspitex's own vital code, not LOINC)       |
| `bodyTemperature`        | `8310-5`                                                         |
| `systolicBloodPressure`  | `8480-6`                                                         |
| `diastolicBloodPressure` | `8462-4`                                                         |
| `heartRateVariability`   | `80404-7`                                                        |

## Example cURL request

```bash
curl -X GET \
  'https://api.staging.ovok.com/v1/slim/trends/realtime?patientId=c3499c27-2973-0a7f-807e-fb8676a92dcb&startTime=2026-09-27T09:00:00Z&endTime=2026-09-28T09:00:00Z&graphType=heartRate,respiratoryRate' \
  -H 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3OTEwMzk4NzYsImV4cCI6MTc5MTA0MzQ3Nn0.taVwIGrk1BB1InLcw3QMs9ni4hIh6XspORnJczusgnI'
```

## Response structure

Identical to `GET /v1/slim/trends/graphs`: graph type, then device key, each with:

- **dataPoints**: Array of timestamped measurements with threshold comparisons
- **stats**: Statistical summary (average, min, max, total count)



## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `patientId` | query | `string` | **yes** |  |
| `startTime` | query | `string` | **yes** |  |
| `endTime` | query | `string` | **yes** |  |
| `graphType` | query | `string` | **yes** |  |



## Responses

| Code | Description |
| --- | --- |
| `200` | Successfully retrieved realtime trends data grouped by device and graph type |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `GetGraphsDataResponseDto` (`application/json`)

Trends data grouped by graph type and device ID

`object`
