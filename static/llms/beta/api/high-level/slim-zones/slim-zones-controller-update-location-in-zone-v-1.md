---
title: "Update location in zone"
sidebar_label: "Update location in zone"
description: "Update a location that belongs to the zone. Location must have managingOrganization equal to zoneId."
---

# Update location in zone

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method put">PUT</span> <code className="endpoint-hero__path">{"/v1/slim/zones/{zoneId}/locations/{locationId}"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Update a location that belongs to the zone. Location must have managingOrganization equal to zoneId.


## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `zoneId` | path | `string` | **yes** |  |
| `locationId` | path | `string` | **yes** |  |


## Request body

**Content-Type:** `application/json`

- `name`: `string` **(required)**
- `floor`: `string`
- `room`: `string`
- `bed`: `string`
- `deviceId`: `—`
- `patientId`: `string`


## Responses

| Code | Description |
| --- | --- |
| `200` | Updated location. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `SlimLocationResponseDto` (`application/json`)

- `name`: `string` **(required)**
- `floor`: `string`
- `room`: `string`
- `bed`: `string`
- `organizationId`: `string`
- `organizationName`: `string`
- `deviceName`: `string`
- `patientName`: `string`

**Example**

```json
{
  "name": "My Medical Project - Room 201",
  "floor": "2",
  "room": "201",
  "bed": "A",
  "organizationId": "519255ae-1f74-ffc5-ddd2-9979295c7572",
  "organizationName": "My Medical Project North Campus",
  "deviceName": "Patient Monitor Device #x3knLfnamy",
  "patientName": "Max"
}
```
