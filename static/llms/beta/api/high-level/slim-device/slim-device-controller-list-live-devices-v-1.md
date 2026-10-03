---
title: "List live devices"
sidebar_label: "List live devices"
description: "List live device rows for the dashboard's monitoring views."
---

# List live devices

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/slim/device/live"}</code></div>
</div>

<ApiBase inline={false} />

</div>

List live device rows for the dashboard's monitoring views.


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
| `200` | Live devices retrieved successfully. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `SlimDeviceLiveResponseDto` (`application/json`)

- `total`: `number` **(required)**
- `page`: `number` **(required)**
- `count`: `number` **(required)**
- `resources`: `object[]` **(required)**
  - `device`: `object`
  - `patient`: `object`
  - `location`: `object`
  - `organization`: `object`
  - `telemetry`: `object`
  - `alerts`: `object`
  - `calculatedFields`: `object`

**Example**

```json
{
  "total": 1,
  "page": 0,
  "count": 20,
  "resources": [
    {
      "device": {
        "resourceType": "Device",
        "id": "a5a74a6d-f092-78b8-8cb6-ea23b7d7f257",
        "status": "active"
      },
      "patient": {
        "resourceType": "Patient",
        "id": "de5c57ff-7257-57b0-13ab-aab6f5f91498"
      },
      "location": {
        "id": "d219c681-01f5-32de-10ad-d2cf42fb9dbe",
        "name": "Room 201 Bed 1"
      },
      "organization": {
        "id": "519255ae-1f74-ffc5-ddd2-9979295c7572",
        "name": "My Medical Project"
      }
    }
  ]
}
```
