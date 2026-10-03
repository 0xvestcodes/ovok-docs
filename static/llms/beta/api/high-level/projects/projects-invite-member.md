---
title: "Invite a Practitioner to the current project"
sidebar_label: "Invite a Practitioner to the current project"
description: "Creates a new Practitioner + User + ProjectMembership on the caller's project and emails the invitee a magic-link to set their password. An address that already"
---

# Invite a Practitioner to the current project

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method post">POST</span> <code className="endpoint-hero__path">{"/v1/projects/me/members"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Creates a new Practitioner + User + ProjectMembership on the caller's project and emails the invitee a magic-link to set their password. An address that already signs in (a password, or another project) gets the membership but no email, and answers `existingAccount: true`. `access`: the membership's access[] entries (AccessPolicies of this project only, 400 otherwise), on the project's default practitioner policy as their base (409 `invitation_not_configured` without one). Rejects with 409 when a member with the same email already exists; 403 when PRACTITIONER_INVITATION_ENABLED is off on the project.



## Request body

**Content-Type:** `application/json`

- `email`: `string` **(required)**
- `firstName`: `string` **(required)**
- `lastName`: `string` **(required)**
- `admin`: `boolean` **(required)**
- `access`: `array`


## Responses

| Code | Description |
| --- | --- |
| `200` | The newly-added project member (pending until they set a password). |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `InviteProjectMemberResponseDto` (`application/json`)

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
- `existingAccount`: `boolean` **(required)**
