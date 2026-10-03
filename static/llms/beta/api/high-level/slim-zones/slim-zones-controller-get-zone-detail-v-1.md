---
title: "Get zone detail"
sidebar_label: "Get zone detail"
description: "# Get Zone Detail"
---

# Get zone detail

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/slim/zones/{zoneId}"}</code></div>
</div>

<ApiBase inline={false} />

</div>

# Get Zone Detail

Returns the full detail of a single zone (FHIR `Organization`), including all of its locations and the devices and residents assigned to each location. This is the drill-down view used by the dashboard when a user clicks into a specific zone.

**Path Parameters:**
- `zoneId` (string) -- the Organization resource ID representing the zone.

**Auth:** Bearer token. Requires `Organization:read` and `Location:read` access via the role-based access guard.

**Response:** A `ZoneDetailResponse` containing:
- `id` -- the zone (Organization) ID.
- `name` -- the zone display name.
- `locations` -- array of locations, each with `id`, `name`, `floor`, `room`, `bed`, plus nested `devices` and `residents` arrays. Devices and residents within each location are sorted using locale-aware natural ordering.

**Notes:**
- All locations belonging to the zone are fetched by paginating through the location list in pages of 100 until exhausted.
- Returns 404 if the zone Organization does not exist.



## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `zoneId` | path | `string` | **yes** |  |



## Responses

| Code | Description |
| --- | --- |
| `200` | Zone detail with nested locations, devices and residents. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `ZoneDetailResponseDto` (`application/json`)

Zone detail with nested locations, devices and residents per location.

- `id`: `string` **(required)**
- `name`: `string` **(required)**
- `locations`: `object[]` **(required)**
  - `id`: `string` **(required)**
  - `name`: `string` **(required)**
  - `floor`: `string`
  - `room`: `string`
  - `bed`: `string`
  - `devices`: `object[]` **(required)**
  - `residents`: `object[]` **(required)**
