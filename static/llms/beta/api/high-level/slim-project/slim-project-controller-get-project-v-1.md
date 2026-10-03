---
title: "Get a project"
sidebar_label: "Get a project"
description: "You can get a project as admin."
---

# Get a project

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/slim/project/{id}"}</code></div>
</div>

<ApiBase inline={false} />

</div>

You can get a project as admin.


## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | `string` | **yes** |  |



## Responses

| Code | Description |
| --- | --- |
| `200` | The project was retrieved successfully. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `SlimProjectResponseDto` (`application/json`)

- `resourceType`: `string` **(required)**
- `id`: `string` **(required)**
- `name`: `string` **(required)**
- `address`: `object[]`
  - `use`: `string`
  - `type`: `string`
  - `text`: `string`
  - `line`: `string[]`
  - `city`: `string`
  - `district`: `string`
  - `state`: `string`
  - `postalCode`: `string`
  - `country`: `string`
- `contact`: `object[]`
  - `telecom`: `object[]`
  - `name`: `object`
  - `address`: `object`
- `settings`: `object`
  - `timeZone`: `string`
  - `trendsPeriod`: `object`

**Example**

```json
{
  "resourceType": "Project",
  "id": "f6f4da8d-93e8-8a08-220e-03b7810451d3",
  "name": "Example Project"
}
```
