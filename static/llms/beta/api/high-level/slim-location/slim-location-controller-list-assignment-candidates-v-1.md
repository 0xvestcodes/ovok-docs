---
title: "List location assignment candidates"
sidebar_label: "List location assignment candidates"
description: "Search assignment-ready locations for resident placement flows."
---

# List location assignment candidates

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/slim/location/assignment-candidates"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Search assignment-ready locations for resident placement flows.


## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `search` | query | `string` | no |  |
| `organizationId` | query | `string` | no |  |
| `occupied` | query | `string` | no |  |
| `page` | query | `string` | no |  |
| `count` | query | `string` | no |  |



## Responses

| Code | Description |
| --- | --- |
| `200` | Location assignment candidates retrieved successfully. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `SlimAssignmentCandidatesResponseDto` (`application/json`)

- `total`: `number` **(required)**
- `page`: `number` **(required)**
- `count`: `number` **(required)**
- `resources`: `object[]` **(required)**
  - `locationId`: `string` **(required)**
  - `locationName`: `string` **(required)**
  - `organizationId`: `string` **(required)**
  - `organizationName`: `string` **(required)**
  - `deviceId`: `string` **(required)**
  - `deviceName`: `string` **(required)**
  - `patientId`: `string` **(required)**
  - `patientName`: `string` **(required)**
  - `occupied`: `boolean` **(required)**
  - `assignable`: `boolean` **(required)**
  - `warningCode`: `string` **(required)**

**Example**

```json
{
  "total": 1,
  "page": 0,
  "count": 50,
  "resources": [
    {
      "locationId": "d219c681-01f5-32de-10ad-d2cf42fb9dbe",
      "locationName": "Room 201 Bed 1",
      "organizationId": "519255ae-1f74-ffc5-ddd2-9979295c7572",
      "organizationName": "My Medical Project",
      "deviceId": "a5a74a6d-f092-78b8-8cb6-ea23b7d7f257",
      "deviceName": "Sleepiz/3001472",
      "patientId": "de5c57ff-7257-57b0-13ab-aab6f5f91498",
      "patientName": "Maxi",
      "occupied": true,
      "assignable": true,
      "warningCode": "location_has_existing_resident"
    }
  ]
}
```
