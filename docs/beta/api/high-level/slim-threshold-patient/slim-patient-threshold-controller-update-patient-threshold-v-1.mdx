---
title: "Update patient threshold"
sidebar_label: "Update patient threshold"
description: "# Update Patient Threshold"
---

# Update patient threshold

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method put">PUT</span> <code className="endpoint-hero__path">{"/v1/slim/threshold/patient/{patientId}"}</code></div>
</div>

<ApiBase inline={false} />

</div>

# Update Patient Threshold

Saves a new patient-specific threshold configuration, replacing any previously active threshold. The request body is merged with a freshly calculated threshold (derived from the patient's last 21 days of observation data) and the organization-level defaults before being persisted.

**Path Parameters:**
- `patientId` (string) -- FHIR Patient resource ID.

**Auth:** Bearer token. Requires `CarePlan:update` access via the role-based access guard.

**Request Body:** A `PatientThresholdBodyDto` containing the `settings` object and optional metadata. Each metric in `settings` can specify `mode`, `enabled`, `absolute`, and `relative` bounds.

**Side Effects:**
- All previously active patient thresholds for this patient are **revoked** (status set to `revoked`, period end-dated to now).
- A new threshold CarePlan resource is created with `status: active` and an open-ended period.
- The calculated `average` and `averageRange` values are injected into the saved settings regardless of what the client sends -- these fields are server-authoritative.
- Metrics in `patient-auto` mode have their `absolute`/`relative` bounds replaced with the server-calculated values.
- Metrics in `organization` mode have their `enabled`, `absolute`, and `relative` values overridden by the current organization threshold.
- After saving, `signalsConfigService.updatePatientConfigWithPatientThreshold()` is called to push the new threshold to the Signals alerting pipeline so alerts reflect the updated bounds immediately.

**Notes:**
- The 21-day calculation window is fixed (today minus 21 days through end of today, UTC).
- The out-of-bed monitoring period is always sourced from the organization threshold, even in `patient` mode.
- Returns `424` when the save would switch on an individual `relative` heart-rate or breathing-rate band for a resident with no baseline average: the band would have nothing to be relative to, so no alert could fire.



## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `patientId` | path | `string` | **yes** |  |


## Request body

**Content-Type:** `application/json`

- `id`: `string`
- `patientId`: `string` **(required)**
- `projectId`: `string`
- `status`: `string` **(required)**
- `date`: `string`
- `settings`: `object` **(required)**


## Responses

| Code | Description |
| --- | --- |
| `200` | Patient threshold updated successfully. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `PatientThresholdDto` (`application/json`)

- `id`: `string`
- `patientId`: `string` **(required)**
- `projectId`: `string`
- `status`: `string` **(required)**
- `date`: `string`
- `period`: `object`
  - `start`: `string`
  - `end`: `string`
- `settings`: `object` **(required)**
  - `heartRate`: `object`
  - `meanHeartRate`: `object`
  - `respiratoryRate`: `object`
  - `meanRespiratoryRate`: `object`
  - `durationOfOutOfBed`: `object`
  - `sleepDuration`: `object`
  - `numberOfTimesGettingOutOfBed`: `object`
  - `oxygenSaturation`: `object`
  - `pulseRate`: `object`
  - `perfusionIndex`: `object`
  - `bodyTemperature`: `object`

**Example**

```json
{
  "id": "123",
  "patientId": "patient-123",
  "date": {},
  "settings": {
    "heartRate": {
      "mode": "patient",
      "enabled": true,
      "absolute": {
        "enabled": true,
        "min": 60,
        "max": 100
      }
    },
    "meanHeartRate": {
      "mode": "organization",
      "enabled": true,
      "relative": {
        "enabled": true,
        "min": 0.8,
        "max": 1.2
      },
      "average": 65.5
    }
  }
}
```
