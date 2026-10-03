---
title: "Create device"
sidebar_label: "Create device"
description: "Creates a new device in the system."
---

# Create device

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method post">POST</span> <code className="endpoint-hero__path">{"/v1/slim/device"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Creates a new device in the system.

**Side Effects:**

- A new device resource is created in the FHIR system
- Device is automatically assigned to the current project context
- Device becomes available for patient and location assignment
- Device can start collecting telemetry data once properly configured




## Request body

**Content-Type:** `application/json`

- `name`: `string` **(required)**
- `thingsboardId`: `string`
- `organizationId`: `string`
- `locationId`: `string`
- `patientId`: `string`


## Responses

| Code | Description |
| --- | --- |
| `200` | Device created successfully. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `SlimDeviceResponseDto` (`application/json`)

- `name`: `string` **(required)**
- `status`: `string`
- `statusReason`: `object[]` **(required)**
  - `code`: `string` **(required)**
  - `display`: `string` **(required)**
- `thingsboardId`: `string`
- `organizationId`: `string`
- `organizationName`: `string` **(required)**
- `locationId`: `string`
- `locationName`: `string` **(required)**
- `patientId`: `string`
- `patientName`: `string` **(required)**
- `floor`: `string`
- `room`: `string`
- `bed`: `string`

**Example**

```json
{
  "name": "Patient Monitor Device #x3knLfnamy",
  "status": "active",
  "statusReason": [],
  "thingsboardId": "TB_DEVICE_x3knLfnamy",
  "organizationId": "519255ae-1f74-ffc5-ddd2-9979295c7572",
  "organizationName": "My Medical Project",
  "locationId": "d219c681-01f5-32de-10ad-d2cf42fb9dbe",
  "locationName": "Room 201 Bed 1",
  "patientId": "de5c57ff-7257-57b0-13ab-aab6f5f91498",
  "patientName": "Maxi",
  "floor": "2",
  "room": "201",
  "bed": "A"
}
```
