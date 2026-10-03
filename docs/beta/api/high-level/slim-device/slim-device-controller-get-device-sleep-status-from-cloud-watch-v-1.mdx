---
title: "Get device sleep status from CloudWatch"
sidebar_label: "Get device sleep status from CloudWatch"
description: "Computes the away/awake/asleep status for a device from its latest presence and sleep observations in CloudWatch Logs."
---

# Get device sleep status from CloudWatch

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/slim/device/live/cloudwatch/{deviceId}"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Computes the away/awake/asleep status for a device from its latest presence and sleep observations in CloudWatch Logs.


## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `deviceId` | path | `string` | **yes** |  |



## Responses

| Code | Description |
| --- | --- |
| `200` | Sleep status retrieved successfully. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `SlimDeviceSleepStatusResponseDto` (`application/json`)

- `deviceId`: `string` **(required)**
- `status`: `string` **(required)**
- `presence`: `object` **(required)**
  - `value`: `number` **(required)**
  - `ts`: `number` **(required)**
  - `observation`: `object` **(required)**
- `sleep`: `object` **(required)**
  - `value`: `number` **(required)**
  - `ts`: `number` **(required)**
  - `observation`: `object` **(required)**
- `statusSince`: `number` **(required)**
- `lastSeen`: `number` **(required)**
- `comparison`: `object` **(required)**
  - `cloudWatchStatus`: `string` **(required)**
  - `telemetryStatus`: `string` **(required)**
  - `inSync`: `boolean` **(required)**
  - `cloudWatchStatusSince`: `number` **(required)**
  - `telemetryStatusSince`: `number` **(required)**
  - `statusChangeLatencyMs`: `number` **(required)**
  - `stalenessMs`: `number` **(required)**
  - `telemetryError`: `string` **(required)**

**Example**

```json
{
  "deviceId": "3001518",
  "status": "asleep",
  "presence": {
    "value": 1,
    "ts": 1782208825000,
    "observation": {
      "resourceType": "Observation",
      "code": {
        "coding": [
          {
            "code": "presence-detection",
            "display": "Presence"
          }
        ]
      },
      "effectiveInstant": {},
      "valueSampledData": {
        "data": "1"
      },
      "device": {
        "reference": "Device/3001518"
      }
    }
  },
  "sleep": {
    "value": 0,
    "ts": 1782208825000,
    "observation": {
      "resourceType": "Observation",
      "code": {
        "coding": [
          {
            "code": "107145-5",
            "display": "Sleep status"
          }
        ]
      },
      "effectiveInstant": {},
      "valueSampledData": {
        "data": "0 0 0 0"
      },
      "device": {
        "reference": "Device/3001518"
      },
      "component": [
        {
          "code": {
            "coding": [
              {
                "code": "107145-5",
                "display": "AVERAGE"
              }
            ]
          },
          "valueQuantity": {
            "value": 0,
            "unit": "1",
            "system": "http://unitsofmeasure.org",
            "code": "1"
          }
        }
      ]
    }
  },
  "statusSince": 1782208000000,
  "lastSeen": 1782208825000,
  "comparison": {
    "cloudWatchStatus": "asleep",
    "telemetryStatus": "asleep",
    "inSync": true,
    "cloudWatchStatusSince": 1782208000000,
    "telemetryStatusSince": 1782208006000,
    "statusChangeLatencyMs": 6000,
    "stalenessMs": null,
    "telemetryError": null
  }
}
```
