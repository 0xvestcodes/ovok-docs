---
title: "List the projects the caller administers"
sidebar_label: "List the projects the caller administers"
description: "Every other /v1/projects route answers about the single project the bearer token resolves to, so a Practitioner with several projects cannot discover them. This"
---

# List the projects the caller administers

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/projects"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Every other /v1/projects route answers about the single project the bearer token resolves to, so a Practitioner with several projects cannot discover them. This returns the caller's own Practitioner memberships filtered to admin ones, with the id, name and tenant code a project picker needs — the tenant code being what POST /v1/auth/tenant/Practitioner/login/token takes to switch project. A project with no tenant code (one made before codes were allocated in the creating request) is listed with a null code rather than omitted. Paged with the same page/count contract as GET /v1/projects/me/members; total counts the projects the caller administers, not their memberships.


## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `page` | query | `string` | no |  |
| `count` | query | `string` | no |  |



## Responses

| Code | Description |
| --- | --- |
| `200` | The caller's administered projects: id, name and tenant code. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `ListAdministeredProjectsResponseDto` (`application/json`)

- `total`: `number` **(required)**
- `page`: `number` **(required)**
- `count`: `number` **(required)**
- `resources`: `object[]` **(required)**
  - `projectId`: `string` **(required)**
  - `name`: `string` **(required)**
  - `tenantCode`: `string` **(required)**
  - `isMainProject`: `boolean` **(required)**
  - `parentProjectId`: `string` **(required)**

**Example**

```json
{
  "total": 1,
  "page": 0,
  "count": 20,
  "resources": [
    {
      "projectId": "f21e09ce-b1dc-4a9a-92be-f3775770679b",
      "name": "Ovok Signals Monitor",
      "tenantCode": "ovok-signals-monitor",
      "isMainProject": true,
      "parentProjectId": null
    }
  ]
}
```
