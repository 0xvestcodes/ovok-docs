---
title: "Create a share invite"
sidebar_label: "Create a share invite"
description: "Creates a one-time invite to share the given Observation codes until revoked. endsAt must be null for now: a share with an end date is refused (400) until the s"
---

# Create a share invite

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method post">POST</span> <code className="endpoint-hero__path">{"/v1/patient-sharing/invites"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Creates a one-time invite to share the given Observation codes until revoked. endsAt must be null for now: a share with an end date is refused (400) until the scheduled expiry job exists. The code is returned once; only its hash is stored. Invites expire after 15 minutes.



## Request body

**Content-Type:** `application/json`

- `codes`: `array` **(required)**
- `endsAt`: `string` **(required)**


## Responses

| Code | Description |
| --- | --- |
| `201` | Success. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `201` → `PatientSharingInviteDto` (`application/json`)

- `inviteId`: `string` **(required)**
- `code`: `string` **(required)**
- `expiresAt`: `string` **(required)**

**Example**

```json
{
  "inviteId": "6f1c9c2e-3b1e-4b8f-9d7a-2c4e5f6a7b8c",
  "code": "Jp0xP8b6tq3gRr2cN6m1Vw9sYd4kLh7e",
  "expiresAt": {}
}
```
