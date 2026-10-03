---
title: "Update threshold"
sidebar_label: "Update threshold"
description: "Updates the threshold configuration for the project."
---

# Update threshold

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method put">PUT</span> <code className="endpoint-hero__path">{"/v1/slim/threshold"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Updates the threshold configuration for the project.

**Side Effects:**

- Threshold configuration is updated in the system
- All project thresholds are recalculated based on the new configuration
- Alert and monitoring parameters are updated immediately
- Existing alerts may be triggered or cleared based on new thresholds
- System logs the threshold update for audit purposes

- `durationOfOutOfBed` is seconds unit
- `sleepDuration` is hours unit
- `meanHeartRate` and `meanRespiratoryRate` cannot be enabled for the home: a relative band gives a resident
  without a baseline of their own no alarm, so the PUT answers 422 on the field. Set baseline limits per resident.




## Request body

**Content-Type:** `application/json`

- `id`: `string`
- `projectId`: `string`
- `status`: `string` **(required)**
- `date`: `string`
- `settings`: `object` **(required)**


## Responses

| Code | Description |
| --- | --- |
| `200` | Threshold updated successfully. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `SlimThresholdResponseDto` (`application/json`)

- `id`: `string`
- `projectId`: `string`
- `status`: `string` **(required)**
- `date`: `string`
- `settings`: `object` **(required)**
  - `heartRate`: `object`
  - `meanHeartRate`: `object`
  - `respiratoryRate`: `object`
  - `meanRespiratoryRate`: `object`
  - `durationOfOutOfBed`: `object`
  - `sleepDuration`: `object`
  - `numberOfTimesGettingOutOfBed`: `object`

**Example**

```json
{
  "id": "c51f7b72-279e-26fd-7cf6-6d9d61e7f720",
  "projectId": "f6f4da8d-93e8-8a08-220e-03b7810451d3",
  "status": "active",
  "date": {},
  "settings": {
    "heartRate": {
      "mode": "organization",
      "enabled": true,
      "absolute": {
        "enabled": true,
        "min": 40,
        "max": 110
      }
    },
    "meanHeartRate": {
      "mode": "organization",
      "enabled": false,
      "relative": {
        "enabled": false,
        "min": 0.8,
        "max": 1.2
      }
    },
    "respiratoryRate": {
      "mode": "organization",
      "enabled": true,
      "absolute": {
        "enabled": true,
        "min": 8,
        "max": 25
      }
    },
    "meanRespiratoryRate": {
      "mode": "organization",
      "enabled": false,
      "relative": {
        "enabled": false,
        "min": 0.8,
        "max": 1.2
      }
    },
    "durationOfOutOfBed": {
      "mode": "organization",
      "enabled": true,
      "period": {
        "start": "19:00:00",
        "end": "09:00:00"
      },
      "absolute": {
        "enabled": true,
        "max": 600
      }
    },
    "sleepDuration": {
      "mode": "organization",
      "enabled": true,
      "absolute": {
        "enabled": true,
        "min": 7,
        "max": 10
      }
    },
    "numberOfTimesGettingOutOfBed": {
      "mode": "organization",
      "enabled": true,
      "absolute": {
        "enabled": true,
        "max": 0
      }
    }
  }
}
```
