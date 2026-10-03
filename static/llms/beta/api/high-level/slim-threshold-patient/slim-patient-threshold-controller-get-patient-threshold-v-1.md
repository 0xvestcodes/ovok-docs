---
title: "Get patient effective threshold"
sidebar_label: "Get patient effective threshold"
description: "# Get Patient Effective Threshold"
---

# Get patient effective threshold

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/slim/threshold/patient/{patientId}"}</code></div>
</div>

<ApiBase inline={false} />

</div>

# Get Patient Effective Threshold

Returns the effective threshold settings for a specific patient. The effective threshold is the result of merging the patient's own saved threshold with the organization-level defaults: any metric whose `mode` is `organization` inherits its `enabled`, `absolute`, `relative`, and `period` values from the organization threshold.

If no patient-specific threshold has been saved yet, the organization threshold is returned directly (with `patientId` set to the requested patient).

**Path Parameters:**
- `patientId` (string) -- FHIR Patient resource ID.

**Auth:** Bearer token. Requires `CarePlan:read` access via the role-based access guard.

**Response:** A `PatientThresholdDto` containing per-metric settings for: `heartRate`, `meanHeartRate`, `respiratoryRate`, `meanRespiratoryRate`, `durationOfOutOfBed`, `sleepDuration`, and `numberOfTimesGettingOutOfBed`. Each metric includes `enabled`, `mode` (`patient` | `patient-auto` | `organization`), `absolute`/`relative` bounds, `average`, `averageRange`, and `period`.

**Notes:**
- This endpoint is read-only; it does not create or persist a threshold. Use `PUT` to save changes.
- The organization threshold is memoized per-request per project to avoid redundant lookups when multiple patients share the same project.
- The default monitoring period for metrics that lack an explicit period is `09:00:00` with a 24-hour duration.



## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `patientId` | path | `string` | **yes** |  |



## Responses

| Code | Description |
| --- | --- |
| `200` | Patient effective threshold retrieved successfully. |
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
