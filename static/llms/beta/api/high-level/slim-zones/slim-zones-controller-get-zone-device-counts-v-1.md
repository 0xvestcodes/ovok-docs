---
title: "Get zone device counts"
sidebar_label: "Get zone device counts"
description: "Return aggregate device counts per zone for the current project. By default, `deviceCount` matches the rows returned by `/v1/slim/device/live` for each zone (ac"
---

# Get zone device counts

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/slim/zones/device-counts"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Return aggregate device counts per zone for the current project. By default, `deviceCount` matches the rows returned by `/v1/slim/device/live` for each zone (active resident live rows only). Pass `all=true` to count all devices in each zone instead. `includeUnassigned=true` adds an extra bucket for devices without a zone. `includeEmpty=true` keeps project zones in the response even when they currently have zero matching devices.


## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `all` | query | `string` | no | When false or omitted, deviceCount matches the rows returned by `/v1/slim/device/live` for each zone (active residents only). Set to true to count all devices in each zone. |
| `effectiveSleepStatus` | query | `string` | no |  |
| `includeUnassigned` | query | `string` | no | Whether to include an extra unassigned bucket for devices without a zone. |
| `includeEmpty` | query | `string` | no | Whether to include project zones that currently have zero matching devices. |



## Responses

| Code | Description |
| --- | --- |
| `200` | Zone device counts retrieved successfully. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `SlimOrganizationCountResponseDto` (`application/json`)

- `total`: `number` **(required)**
- `totalDeviceCount`: `number` **(required)**
- `totalAssignedResidentDeviceCount`: `number` **(required)**
- `totalActiveDeviceCount`: `number` **(required)**
- `totalInactiveDeviceCount`: `number` **(required)**
- `resources`: `object[]` **(required)**
  - `organization`: `object`
  - `deviceCount`: `number` **(required)**
  - `assignedResidentDeviceCount`: `number` **(required)**
  - `activeDeviceCount`: `number` **(required)**
  - `inactiveDeviceCount`: `number` **(required)**

**Example**

```json
{
  "total": 2,
  "totalDeviceCount": 18,
  "totalAssignedResidentDeviceCount": 18,
  "totalActiveDeviceCount": 16,
  "totalInactiveDeviceCount": 2,
  "resources": [
    {
      "organization": {
        "resourceType": "Organization",
        "id": "519255ae-1f74-ffc5-ddd2-9979295c7572",
        "name": "My Medical Project",
        "meta": {
          "project": "f6f4da8d-93e8-8a08-220e-03b7810451d3",
          "lastUpdated": {}
        }
      },
      "deviceCount": 12,
      "assignedResidentDeviceCount": 12,
      "activeDeviceCount": 11,
      "inactiveDeviceCount": 1
    },
    {
      "organization": {
        "resourceType": "Organization",
        "id": "fa48d626-f96b-dbe0-056b-48a353dbd2ed",
        "name": "My Medical Project - Branch",
        "meta": {
          "project": "f6f4da8d-93e8-8a08-220e-03b7810451d3",
          "lastUpdated": {}
        }
      },
      "deviceCount": 6,
      "assignedResidentDeviceCount": 6,
      "activeDeviceCount": 5,
      "inactiveDeviceCount": 1
    }
  ]
}
```
