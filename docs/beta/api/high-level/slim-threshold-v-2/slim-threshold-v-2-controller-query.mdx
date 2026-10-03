---
title: "Get current org threshold (v2)"
sidebar_label: "Get current org threshold (v2)"
description: "Retrieves the current org threshold configuration in the v2 contract."
---

# Get current org threshold (v2)

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v2/slim/threshold"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Retrieves the current org threshold configuration in the v2 contract.

**v2 highlights:**

- `settings.heartRate` and `settings.respiratoryRate` carry `mode:
  'organization'` with absolute bounds. A home stored on a baseline band
  before carehub-product-roadmap#1258 still reads back as `mode:
  'baseline'` with `deviationPercent`; a PUT no longer accepts that, so
  such a home must send an absolute band. Baseline limits are per
  resident.
- `settings.outOfBed.maxDurationSeconds` is a non-negative multiple of 60.
  `deviationPercent` is the home's relative out-of-bed band, or `null`.
  `baselineAverage` and `effectiveMaxDurationSeconds` are per resident,
  so they are `null` here; see `GET /v2/slim/threshold/patient/{id}`.
- `settings.bedTimePeriod` is a TOP-LEVEL field (not nested in
  `outOfBed`) — the window individualises independently of the OOB
  duration. `timezone` is server-resolved: the home's zone (Europe/Berlin
  unless it set one), in which `start` and `end` are wall-clock times. A
  window nobody stored reads as 19:00→09:00, the window the out-of-bed check
  applies to it.
- `ranges`: the range each vital's limits may take in this home, as
  `{ heartRate: {min, max}, respiratoryRate: {min, max} }`. Always
  present: what the home has set, else the default (heart rate 40–120,
  respiratory rate 4–60).
- `settings.oxygenSaturation`, `pulseRate`, `perfusionIndex`,
  `bodyTemperature`: `null` until the home watches the vital, else
  `{ mode: 'organization', enabled, min, max }`, where `min` or `max` is
  `null` for a one-sided limit. Signals evaluates them, and `ranges`
  carries a range for each.
- Dropped from v1: `sleepDuration`, `numberOfTimesGettingOutOfBed`,
  standalone `meanHeartRate` / `meanRespiratoryRate`, `status`, `date`,
  the `patient-auto` mode, and the deprecated `durationSeconds`.
- If the stored thresholds cannot be read, the GET answers 502, never an
  empty (all-disabled) template. A home with no thresholds yet still gets
  the empty template with 200.
- v1 remains available at `/v1/slim/threshold` byte-for-byte.





## Responses

| Code | Description |
| --- | --- |
| `200` | Current v2 threshold retrieved successfully. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `OrgThresholdV2ResponseDto` (`application/json`)

- `id`: `string` **(required)**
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
  "id": "plan-def-uuid",
  "projectId": "project-1",
  "updatedAt": {},
  "settings": {
    "heartRate": {
      "mode": "organization",
      "enabled": true,
      "min": 55,
      "max": 110
    },
    "respiratoryRate": {
      "mode": "organization",
      "enabled": true,
      "min": 10,
      "max": 22
    },
    "outOfBed": {
      "mode": "organization",
      "enabled": true,
      "maxDurationSeconds": 900,
      "deviationPercent": 50,
      "baselineAverage": null,
      "effectiveMaxDurationSeconds": null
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
  "signalsSync": {
    "status": "ok"
  }
}
```
