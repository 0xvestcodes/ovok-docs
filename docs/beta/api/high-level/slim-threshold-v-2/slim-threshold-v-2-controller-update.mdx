---
title: "Update org threshold (v2)"
sidebar_label: "Update org threshold (v2)"
description: "Updates the org threshold in the v2 contract. `mode` is required on"
---

# Update org threshold (v2)

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method put">PUT</span> <code className="endpoint-hero__path">{"/v2/slim/threshold"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Updates the org threshold in the v2 contract. `mode` is required on
every settings field; `'patient'` is not a valid mode on the org
endpoint.

- `settings.heartRate.mode`: `'organization'` (send `min` + `max`) or
  `'baseline'` (send `deviationPercent`).
- Same for `settings.respiratoryRate`.
- `settings.outOfBed`: `mode: 'organization'` + `enabled` +
  `maxDurationSeconds` (multiple of 60, 0 ≤ n ≤ 86400), plus an optional
  `deviationPercent` (integer 5–300, or `null` to switch it off): every
  resident on the home's out-of-bed setting alerts once an exit runs that
  far past their own usual exit, if that is sooner than
  `maxDurationSeconds`. Leaving it out keeps what is stored.
- `settings.bedTimePeriod`: `mode: 'organization'` + `start` + `end`
  (both `HH:MM:SS`; `end === start` ⇒ 24h; `end < start` ⇒
  midnight-crossing).
- `settings.oxygenSaturation`, `pulseRate`, `perfusionIndex`,
  `bodyTemperature` (each optional): `&#123; mode: 'organization', enabled,
  min, max &#125;`, the home's default for every resident. Either bound may be
  `null` for a one-sided limit, such as an SpO₂ minimum. An enabled vital
  needs at least one bound, and `min < max`. Leaving one out, or sending
  `null`, keeps what is stored, so a client that never names these vitals
  does not change them. Disabling one removes its rules in Signals.
  Signals evaluates them, and a save that changes one waits until Signals
  confirms every resident.
- `ranges` (optional): the range each vital's limits may take in this
  home, for the home and every resident alike. Per vital, `{min, max}`
  with `min < max`, inside heart rate 20–300, respiratory rate 4–150,
  SpO₂ 50–100 %, pulse 20–300, PI 0–20 % and body temperature 30–45 °C.
  A vital left out keeps its stored range, or the default when none is
  stored: heart rate 40–120, respiratory rate 4–60, SpO₂ 70–100, pulse
  40–120, PI 0–20 and body temperature 34–42. A range for SpO₂, pulse,
  PI or temperature is kept with that vital's setting, so the home must
  have set the vital (it can be disabled); otherwise the PUT answers 422
  on `ranges.<vital>`.
  A children's home sets e.g. `ranges: { heartRate: {min: 40, max: 220} }`.
- Every enabled limit, the four vitals' included, must sit inside its
  range, counting the `ranges` in the same PUT. One outside answers 422
  naming the field (e.g. `settings.heartRate.max`), and nothing is saved.
  A disabled band is not checked, since it cannot alert.
- Narrowing a range does not rewrite residents whose limits fall outside
  it. A resident's next change to such a limit must fit; their other
  edits still save.
- If the stored thresholds cannot be read, the PUT answers 502 and
  nothing is saved.
- Unknown top-level and extra branch keys are stripped — you can echo a
  GET response as a PUT body during migration. An echoed `ranges` is
  stored as sent.




## Request body

**Content-Type:** `application/json`

- `settings`: `object` **(required)**
- `ranges`: `object`


## Responses

| Code | Description |
| --- | --- |
| `200` | v2 threshold updated successfully. |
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
      "mode": "baseline",
      "enabled": true,
      "deviationPercent": 20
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
