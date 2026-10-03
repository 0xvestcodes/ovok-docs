---
title: "Query devices with telemetry (compatibility)"
sidebar_label: "Query devices with telemetry (compatibility)"
description: "Compatibility route for legacy query clients. Prefer the focused `/v1/slim/device` and `/v1/slim/patient` route families for new integrations."
---

# Query devices with telemetry (compatibility)

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/slim/query"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Compatibility route for legacy query clients. Prefer the focused `/v1/slim/device` and `/v1/slim/patient` route families for new integrations.


## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `sortBy` | query | `string` | no |  |
| `orderBy` | query | `string` | no |  |
| `search` | query | `string` | no |  |
| `deviceId` | query | `string` | no | Restrict results to a single device (matched against the device identifier). |
| `project` | query | `string` | no | project is ignored for scoping; server uses auth token project only. |
| `effectiveSleepStatus` | query | `string` | no |  |
| `organization` | query | `—` | no |  |
| `residentState` | query | `string` | no |  |
| `includeUnassigned` | query | `string` | no |  |
| `page` | query | `string` | no |  |
| `count` | query | `string` | no |  |
| `mustInclude` | query | `string` | **yes** |  |
| `shouldInclude` | query | `string` | **yes** |  |



## Responses

| Code | Description |
| --- | --- |
| `200` | Query results retrieved successfully. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `SlimQueryResponseDto` (`application/json`)

- `total`: `number` **(required)**
- `resources`: `object[]` **(required)**

**Example**

```json
{
  "total": 25,
  "resources": [
    {
      "device": {
        "resourceType": "Device",
        "id": "a5a74a6d-f092-78b8-8cb6-ea23b7d7f257",
        "deviceName": [
          {
            "type": "user-friendly-name",
            "name": "Patient Monitor #x3knLfnamy"
          }
        ]
      },
      "patient": {
        "resourceType": "Patient",
        "id": "de5c57ff-7257-57b0-13ab-aab6f5f91498",
        "name": [
          {
            "given": [
              "Max"
            ],
            "family": "Mustermann"
          }
        ]
      },
      "location": {
        "resourceType": "Location",
        "id": "d219c681-01f5-32de-10ad-d2cf42fb9dbe",
        "name": "Room 201"
      },
      "organization": {
        "resourceType": "Organization",
        "id": "519255ae-1f74-ffc5-ddd2-9979295c7572",
        "name": "My Medical Project"
      }
    }
  ]
}
```
