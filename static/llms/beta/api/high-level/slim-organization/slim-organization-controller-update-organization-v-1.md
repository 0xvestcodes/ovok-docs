---
title: "Update organization"
sidebar_label: "Update organization"
description: "Updates an existing organization's information."
---

# Update organization

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method put">PUT</span> <code className="endpoint-hero__path">{"/v1/slim/organization/{id}"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Updates an existing organization's information.

**Side Effects:**

- Organization data is modified in the FHIR system
- Associated devices may be updated if organization relationships change
- Historical data remains intact, but new data will reflect the updated organization information
- Any active monitoring or alerts may be affected by the changes



## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | `string` | **yes** |  |


## Request body

**Content-Type:** `application/json`

- `name`: `string` **(required)**
- `parentOrganizationId`: `string`
- `description`: `string`


## Responses

| Code | Description |
| --- | --- |
| `200` | Organization updated successfully. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `SlimOrganizationResponseDto` (`application/json`)

- `name`: `string` **(required)**
- `parentOrganizationId`: `string`
- `description`: `string`

**Example**

```json
{
  "name": "My Medical Project",
  "parentOrganizationId": "3e20509a-53de-83ad-42ad-73af6f871710"
}
```
