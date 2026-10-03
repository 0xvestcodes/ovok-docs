---
title: "Create location in zone"
sidebar_label: "Create location in zone"
description: "# Create Location in Zone"
---

# Create location in zone

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method post">POST</span> <code className="endpoint-hero__path">{"/v1/slim/zones/{zoneId}/locations"}</code></div>
</div>

<ApiBase inline={false} />

</div>

# Create Location in Zone

Creates a new FHIR `Location` resource within the specified zone (Organization). The location is automatically associated with the zone via its `managingOrganization` reference.

**Path Parameters:**
- `zoneId` (string) -- the Organization resource ID representing the zone.

**Auth:** Bearer token. Requires `Location:create` and `Device:update` access via the role-based access guard.

**Request Body:**
- `name` (string, required) -- display name for the location.
- `floor` (string, optional) -- floor identifier.
- `room` (string, optional) -- room identifier.
- `bed` (string, optional) -- bed identifier.

**Side Effects:**
- A new FHIR `Location` resource is created in the caller's project with `managingOrganization` set to the zone.

**Notes:**
- Returns 404 if the `zoneId` does not resolve to an existing Organization.
- The location is created by the location service, which sets the `organizationId` from the path parameter.



## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `zoneId` | path | `string` | **yes** |  |


## Request body

**Content-Type:** `application/json`

- `name`: `string` **(required)**
- `floor`: `string`
- `room`: `string`
- `bed`: `string`


## Responses

| Code | Description |
| --- | --- |
| `200` | Location created in zone. |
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
