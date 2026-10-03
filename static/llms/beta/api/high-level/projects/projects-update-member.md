---
title: "Update a project member"
sidebar_label: "Update a project member"
description: "Toggle the admin flag on an existing Practitioner ProjectMembership, and/or replace its access[] entries (AccessPolicies of this project only, 400 otherwise; ne"
---

# Update a project member

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method patch">PATCH</span> <code className="endpoint-hero__path">{"/v1/projects/me/members/{membershipId}"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Toggle the admin flag on an existing Practitioner ProjectMembership, and/or replace its access[] entries (AccessPolicies of this project only, 400 otherwise; never none without an accessPolicy). Pass the `versionId` you read: a membership changed since answers 409. Renews ovok-core's cached /auth/me of every session of the member. Cross-project attempts 404; last-admin demotion returns 409 to prevent locking a project out of its own admin surface.


## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `membershipId` | path | `string` | **yes** |  |


## Request body

**Content-Type:** `application/json`

- `admin`: `boolean` **(required)**
- `access`: `array`
- `versionId`: `string`


## Responses

| Code | Description |
| --- | --- |
| `200` | The updated member. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `ProjectMemberResponseDto` (`application/json`)

- `id`: `string` **(required)**
- `email`: `string` **(required)**
- `displayName`: `string` **(required)**
- `firstName`: `string` **(required)**
- `lastName`: `string` **(required)**
- `admin`: `boolean` **(required)**
- `profileType`: `string` **(required)**
- `profileId`: `string` **(required)**
- `pending`: `boolean` **(required)**
- `invitedAt`: `string` **(required)**
- `emailVerified`: `boolean` **(required)**
