---
title: "Get patient effective threshold (v2)"
sidebar_label: "Get patient effective threshold (v2)"
description: "Retrieves the effective patient threshold for a resident in the v2"
---

# Get patient effective threshold (v2)

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v2/slim/threshold/patient/{patientId}"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Retrieves the effective patient threshold for a resident in the v2
contract. Every settings field carries a `mode` that tells the client
whether the value is individualised (`'patient'`) or inherited from the
org (`'organization'`); `'baseline'` on HR/RR indicates baseline-driven
alerting.

- `settings.heartRate` / `respiratoryRate`: discriminated on `mode`
  (`'organization' | 'patient' | 'baseline'`). Absolute branches carry
  `min` + `max`; baseline carries `deviationPercent`. Organization-mode
  fields carry the concrete effective org values so clients never
  compute the fallback themselves.
- `settings.outOfBed` and `settings.bedTimePeriod` individualise
  independently — a resident can have a per-resident bed-time window on
  the org duration, or vice-versa (the #859 case).
- `settings.outOfBed.deviationPercent` (or `null`) is the relative band:
  alert once an exit runs p % past the resident's usual one.
  `baselineAverage` is that usual exit length in seconds: the median
  exit inside the resident's bed-time period over the last 14 nights of
  Sleepiz presence batches, `null` with the band off or fewer than 7
  nights in bed and 5 exits. `effectiveMaxDurationSeconds` is the limit
  the evaluator applies: `maxDurationSeconds`, or the usual exit + p %
  when that is shorter, floored to the minute; `null` when out-of-bed
  alerting is off.
- `timezone` inside `bedTimePeriod` is server-resolved: the zone the
  out-of-bed check reads the window in, which is the home's (Europe/Berlin
  unless the home set one). `start` and `end` are wall-clock times in it.
- A window nobody stored reads as 19:00→09:00, and that is also the window
  the out-of-bed check applies. A stored `end === start` is a deliberate 24 h
  window.
- `settings.oxygenSaturation`, `pulseRate`, `perfusionIndex`,
  `bodyTemperature`: `null` when neither the home nor the resident
  watches the vital, else `{ mode, enabled, min, max }` (`mode` is
  `'organization'` when it follows the home, `'patient'` for the
  resident's own limit). They are read from Signals first, since Signals
  evaluates them; ovok's copy is only the fallback when Signals cannot
  answer, and `signalsSync` says so.
- `ranges`: the home's range for each vital's limits, the same as on
  `GET /v2/slim/threshold`, so an editor can bound a resident's
  inputs.
- When `signalsSync` is `pending` with `trigger-mismatch` or
  `trigger-content-mismatch` (Signals holds something other than the
  last push), this read also flags the resident as "limits not
  confirmed". It then appears on `GET /signals/config/unconfirmed`, where
  `POST /signals/config/unconfirmed/repush` can send their limits again,
  and the next confirmed push clears the flag.



## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `patientId` | path | `string` | **yes** |  |



## Responses

| Code | Description |
| --- | --- |
| `200` | Patient v2 threshold retrieved successfully. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `PatientThresholdV2ResponseDto` (`application/json`)

- `id`: `string` **(required)**
- `patientId`: `string` **(required)**
- `projectId`: `string` **(required)**
- `updatedAt`: `string` **(required)**
- `settings`: `object` **(required)**
  - `heartRate`: `—` **(required)**
  - `respiratoryRate`: `—` **(required)**
  - `outOfBed`: `object` **(required)**
  - `bedTimePeriod`: `object` **(required)**
  - `oxygenSaturation`: `object` **(required)**
  - `pulseRate`: `object` **(required)**
  - `perfusionIndex`: `object` **(required)**
  - `bodyTemperature`: `object` **(required)**
- `ranges`: `object` **(required)**
  - `heartRate`: `object` **(required)**
  - `respiratoryRate`: `object` **(required)**
  - `oxygenSaturation`: `object` **(required)**
  - `pulseRate`: `object` **(required)**
  - `perfusionIndex`: `object` **(required)**
  - `bodyTemperature`: `object` **(required)**
- `signalsSync`: `—` **(required)**

**Example**

```json
{
  "id": "care-plan-uuid",
  "patientId": "patient-123",
  "projectId": "project-1",
  "updatedAt": {},
  "settings": {
    "heartRate": {
      "mode": "patient",
      "enabled": true,
      "min": 60,
      "max": 100
    },
    "respiratoryRate": {
      "mode": "organization",
      "enabled": true,
      "min": 12,
      "max": 20
    },
    "outOfBed": {
      "mode": "patient",
      "enabled": true,
      "maxDurationSeconds": 1200,
      "deviationPercent": 50,
      "baselineAverage": 312,
      "effectiveMaxDurationSeconds": 420
    },
    "bedTimePeriod": {
      "mode": "organization",
      "start": "22:00:00",
      "end": "06:00:00",
      "timezone": "Europe/Berlin"
    }
  },
  "ranges": {
    "heartRate": {
      "min": 40,
      "max": 120
    },
    "respiratoryRate": {
      "min": 4,
      "max": 60
    }
  },
  "signalsSync": null
}
```
