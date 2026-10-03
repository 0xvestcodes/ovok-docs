---
title: "List live device telemetry maps"
sidebar_label: "List live device telemetry maps"
description: "Return paged live telemetry and alerts keyed by device id."
---

# List live device telemetry maps

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/slim/device/live/telemetry"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Return paged live telemetry and alerts keyed by device id.


## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `page` | query | `string` | no |  |
| `count` | query | `string` | no |  |
| `sortBy` | query | `string` | no |  |
| `orderBy` | query | `string` | no |  |
| `search` | query | `string` | no |  |
| `deviceId` | query | `string` | no | Restrict results to a single device (matched against the device identifier). |
| `organizationId` | query | `—` | no |  |
| `effectiveSleepStatus` | query | `string` | no |  |
| `residentState` | query | `string` | no |  |
| `includeUnassigned` | query | `string` | no |  |



## Responses

| Code | Description |
| --- | --- |
| `200` | Live device telemetry retrieved successfully. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `SlimDeviceLiveTelemetryResponseDto` (`application/json`)

- `total`: `number` **(required)**
- `page`: `number` **(required)**
- `count`: `number` **(required)**
- `telemetry`: `object` **(required)**
- `alerts`: `object` **(required)**

**Example**

```json
{
  "total": 1,
  "page": 0,
  "count": 20,
  "telemetry": {
    "a5a74a6d-f092-78b8-8cb6-ea23b7d7f257": {
      "active": {
        "value": true,
        "ts": 1791029421746
      },
      "effectiveHeartRate": {
        "value": 74,
        "ts": 1791029421746
      },
      "effectiveRespiratoryRate": {
        "value": 16,
        "ts": 1791029421746
      },
      "effectiveSleepStatus": {
        "value": "asleep",
        "ts": 1791029421746
      },
      "lastMeasurementTime": {
        "value": {},
        "ts": 1791029421746
      },
      "lastActivityTime": {
        "value": {},
        "ts": 1791029421746
      },
      "name": {
        "value": "Sleepiz/3001472",
        "ts": null
      },
      "effectiveOxygenSaturation": {
        "value": 97,
        "ts": 1791029421746
      },
      "effectivePulseRate": {
        "value": null,
        "ts": null
      },
      "effectiveSystolicBloodPressure": {
        "value": null,
        "ts": null
      },
      "effectiveDiastolicBloodPressure": {
        "value": null,
        "ts": null
      },
      "effectiveHeartRateVariability": {
        "value": null,
        "ts": null
      },
      "effectivePerfusionIndex": {
        "value": null,
        "ts": null
      },
      "effectiveBodyTemperature": {
        "value": null,
        "ts": null
      }
    }
  },
  "alerts": {
    "a5a74a6d-f092-78b8-8cb6-ea23b7d7f257": {
      "heartRate": {
        "alert": false,
        "value": null,
        "message": null,
        "communicationRequestId": null,
        "observationId": null,
        "color": null,
        "state": "normal",
        "updatedAt": null
      },
      "respiratoryRate": {
        "alert": false,
        "value": null,
        "message": null,
        "communicationRequestId": null,
        "observationId": null,
        "color": null,
        "state": "normal",
        "updatedAt": null
      }
    }
  }
}
```
