---
title: "Create a project"
sidebar_label: "Create a project"
description: "Creates a new project owned by the caller as admin, parented on the caller's current project. Response includes the freshly-minted tenant code so callers (e.g. "
---

# Create a project

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method post">POST</span> <code className="endpoint-hero__path">{"/v1/projects"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Creates a new project owned by the caller as admin, parented on the caller's current project. Response includes the freshly-minted tenant code so callers (e.g. the Ovok Builder host tool `create_ovok_project`) can bind to it without a follow-up round-trip. Cross-parent creation stays on the internal /sub-project route, which is gated to project ADMINS; only its optional parentProjectId override is super-admin gated, inside the service. Idempotent by project name identifier: retrying the same request after a tenant-code timeout matches the existing project.



## Request body

**Content-Type:** `application/json`

- `name`: `string` **(required)**


## Responses

| Code | Description |
| --- | --- |
| `200` | The newly-created project: id, tenant code, and echoed name. |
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
