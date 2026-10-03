---
title: "List locations"
sidebar_label: "List locations"
description: "Lists locations for the current project, including related device, patient, and organization details when available."
---

# List locations

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/slim/location"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Lists locations for the current project, including related device, patient, and organization details when available.

Supports pagination and search across location names, device names, patient names, and organization names. Results are
sorted by floor, room, bed, then name for consistent navigation.

**Side Effects:**

- No side effects - this is a read-only operation



## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `search` | query | `string` | no | Search locations by name, device name, patient name, or organization name. |
| `floor` | query | `string` | no | Restrict results to locations with the specified floor code. |
| `room` | query | `string` | no | Restrict results to locations with the specified room code. |
| `bed` | query | `string` | no | Restrict results to locations with the specified bed code. |
| `organizationId` | query | `string` | no | Restrict results to locations managed by the specified organization. |
| `deviceId` | query | `string` | no | Restrict results to locations assigned to the specified device. |
| `page` | query | `string` | no |  |
| `count` | query | `string` | no |  |



## Responses

| Code | Description |
| --- | --- |
| `200` | Locations retrieved successfully. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `SlimListLocationResponseDto` (`application/json`)

- `total`: `number` **(required)**
- `page`: `number` **(required)**
- `count`: `number` **(required)**
- `resources`: `object[]` **(required)**
  - `id`: `string` **(required)**
  - `name`: `string` **(required)**
  - `floor`: `string`
  - `room`: `string`
  - `bed`: `string`
  - `organizationId`: `string`
  - `organizationName`: `string`
  - `deviceName`: `string`
  - `patientName`: `string`
  - `deviceId`: `string`
  - `patientId`: `string`

**Example**

```json
{
  "total": 1,
  "page": 0,
  "count": 20,
  "resources": [
    {
      "id": "d219c681-01f5-32de-10ad-d2cf42fb9dbe",
      "name": "My Medical Project - Room 201",
      "floor": "2",
      "room": "201",
      "bed": "A",
      "organizationId": "519255ae-1f74-ffc5-ddd2-9979295c7572",
      "organizationName": "My Medical Project",
      "deviceName": "Sleepiz/300XXXX",
      "patientName": "Maxi",
      "deviceId": "a5a74a6d-f092-78b8-8cb6-ea23b7d7f257",
      "patientId": "de5c57ff-7257-57b0-13ab-aab6f5f91498"
    }
  ]
}
```
