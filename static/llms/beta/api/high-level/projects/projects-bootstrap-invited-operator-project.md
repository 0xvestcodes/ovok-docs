---
title: "Bootstrap the first project for an invited operator"
sidebar_label: "Bootstrap the first project for an invited operator"
description: "Creates a ROOT project owned by the signed-in operator as admin, for an operator who administers none yet and therefore cannot use POST /v1/projects. Requires t"
---

# Bootstrap the first project for an invited operator

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method post">POST</span> <code className="endpoint-hero__path">{"/v1/projects/bootstrap"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Creates a ROOT project owned by the signed-in operator as admin, for an operator who administers none yet and therefore cannot use POST /v1/projects. Requires the bootstrap key header in addition to the operator bearer token. Idempotent per operator: returns the project they already administer rather than creating a second.



## Request body

**Content-Type:** `application/json`

- `name`: `string` **(required)**


## Responses

| Code | Description |
| --- | --- |
| `200` | The operator's project: id, tenant code, and echoed name. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `CreateProjectResponseDto` (`application/json`)

- `projectId`: `string` **(required)**
- `tenantCode`: `string` **(required)**
- `name`: `string` **(required)**

**Example**

```json
{
  "projectId": "f21e09ce-b1dc-4a9a-92be-f3775770679b",
  "tenantCode": "ovok-signals-monitor",
  "name": "Ovok Signals Monitor"
}
```
