---
title: "Update patient threshold (v2)"
sidebar_label: "Update patient threshold (v2)"
description: "Updates the patient threshold in the v2 contract. `mode` is required on"
---

# Update patient threshold (v2)

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method put">PUT</span> <code className="endpoint-hero__path">{"/v2/slim/threshold/patient/{patientId}"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Updates the patient threshold in the v2 contract. `mode` is required on
every settings field, and dictates which values the branch requires:

- `mode: 'organization'` — follow the org default; send no other
  values.
- `mode: 'patient'` (HR/RR/OOB) — individual absolute bounds. HR/RR:
  `enabled` + `min` + `max`. OOB: `enabled` + `maxDurationSeconds`,
  plus an optional `deviationPercent` (integer 5–300, or `null` to
  switch it off) that alerts sooner when an exit runs that far past the
  resident's usual one. It only ever brings the limit forward:
  `maxDurationSeconds` stays the limit when there is no baseline yet.
  Leaving `deviationPercent` out keeps what is stored.
- `mode: 'baseline'` (HR/RR only) — individual baseline-driven
  alerting. `enabled` + `deviationPercent`.
- `settings.bedTimePeriod`: `mode: 'organization'` (follow org window)
  or `mode: 'patient'` + `start` + `end`.

Semantics:

- Save = applied. If the Signals sync push fails, the endpoint returns
  502 rather than a silent 200 — the FE re-prompts on retry.
- `enabled: false` preserves stored values (bounds or
  deviationPercent) — Disable round-trips untouched.
- `timezone` never travels up on PUT bodies.
- `settings.oxygenSaturation`, `pulseRate`, `perfusionIndex`,
  `bodyTemperature` (each optional): `{ mode: 'organization' }` follows
  the home; `{ mode: 'patient', enabled, min, max }` is the resident's
  own limit, either bound `null` for a one-sided one. Leaving one out,
  or sending `null`, keeps what is stored. Following a home that does
  not watch the vital removes the resident's rule in Signals.
- A resident's own enabled limits, the four vitals' included, must sit
  inside the home's `ranges` (see GET). One outside answers 422
  naming the field, and nothing is saved. A limit sent back unchanged is
  not re-checked, so a home that narrows its range does not block a
  resident's other edits. Ranges are the home's: set them on
  `PUT /v2/slim/threshold`; a `ranges` key here is ignored.



## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `patientId` | path | `string` | **yes** |  |


## Request body

**Content-Type:** `application/json`

- `settings`: `object` **(required)**


## Responses

| Code | Description |
| --- | --- |
| `200` | Patient v2 threshold updated successfully. |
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
