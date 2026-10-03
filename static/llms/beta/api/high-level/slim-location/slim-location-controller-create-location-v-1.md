---
title: "Create location"
sidebar_label: "Create location"
description: "Creates a new location in the system."
---

# Create location

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method post">POST</span> <code className="endpoint-hero__path">{"/v1/slim/location"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Creates a new location in the system.

**Side Effects:**

- A new location resource is created in the FHIR system
- Location is automatically assigned to the current project context
- Associated devices may be updated to link with the new location
- Location becomes available for patient and device management




## Request body

**Content-Type:** `application/json`

- `name`: `string` **(required)**
- `floor`: `string`
- `room`: `string`
- `bed`: `string`
- `organizationId`: `string`


## Responses

| Code | Description |
| --- | --- |
| `200` | Location created successfully. |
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
  "deviceName": "Patient Monitor Device #8p9d8ry1UH",
  "patientName": "Max"
}
```
