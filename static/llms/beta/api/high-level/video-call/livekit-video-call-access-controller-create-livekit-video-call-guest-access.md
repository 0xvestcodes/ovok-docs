---
title: "Create video call guest access"
sidebar_label: "Create video call guest access"
description: "This endpoint creates a video call access URL for a non-Ovok user."
---

# Create video call guest access

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method post">POST</span> <code className="endpoint-hero__path">{"/video-call/livekit/guest-access/{appointmentId}"}</code></div>
</div>

<ApiBase inline={false} />

</div>

This endpoint creates a video call access URL for a non-Ovok user.

## Example cURL request

```bash
curl -X POST \
 --url 'https://api.staging.ovok.com/video-call/livekit/guest-access/87ea5dfc-8b8e-384d-8489-79496e706390' \
 -H 'Authorization: Bearer example.jwt.eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3OTEwMzk4NzYsImV4cCI6MTc5MTA0MzQ3Nn0.taVwIGrk1BB1InLcw3QMs9ni4hIh6XspORnJczusgnI' \
 -H 'Content-Type: application/json' \
 -d '{
     "guestEmail": "max.mustermann@example.com"
}'
```



## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `appointmentId` | path | `string` | **yes** | Appointment ID. |


## Request body

**Content-Type:** `application/json`

- `guestEmail`: `string` **(required)** — Guest email.


## Responses

| Code | Description |
| --- | --- |
| `201` | Created video call guest access. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `201` → `ResponseVideoCallAccessDto` (`application/json`)

- `videoCallUrl`: `string` **(required)** — Video call URL.
- `livekitJwt`: `string` **(required)** — LiveKit JWT.
- `passphrase`: `string` **(required)** — Passphrase for e2e encryption.
