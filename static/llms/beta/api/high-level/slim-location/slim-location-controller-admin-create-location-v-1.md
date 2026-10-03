---
title: "Create location in project (Admin)"
sidebar_label: "Create location in project (Admin)"
description: "# Create Location in Project (Admin)"
---

# Create location in project (Admin)

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method post">POST</span> <code className="endpoint-hero__path">{"/v1/slim/location/admin"}</code></div>
</div>

<ApiBase inline={false} />

</div>

# Create Location in Project (Admin)

Creates a FHIR Location resource in a specific child project using M2M credentials via `MedplumAdminService`. The location is stamped with `meta.project = projectId` so it belongs to the target child project, not the parent.

**Request Body:**
- `projectId` (required, UUID) — the child project to create the location in
- `name` (required, string) — display name (e.g. "Room 18")
- `floor` (optional, string) — floor code stored as a Location type coding
- `room` (optional, string) — room code
- `bed` (optional, string) — bed code
- `organizationId` (optional, UUID) — zone/ward to assign the location to via `managingOrganization`

**Response:** `{ id, name, projectId }` of the created location.

**Auth:** Requires Medplum admin role (`RoleAdminGuard`).

**Side Effects:**
- Creates a FHIR Location resource in the target project
- If `organizationId` is provided, sets `managingOrganization` reference on the location




## Request body

**Content-Type:** `application/json`

- `projectId`: `string` **(required)**
- `name`: `string` **(required)**
- `floor`: `string`
- `room`: `string`
- `bed`: `string`
- `organizationId`: `string`


## Responses

| Code | Description |
| --- | --- |
| `200` | Location created successfully. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |
