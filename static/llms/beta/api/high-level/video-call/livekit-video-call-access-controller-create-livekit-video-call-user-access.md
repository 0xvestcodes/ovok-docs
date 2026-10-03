---
title: "Create video call Ovok-user access"
sidebar_label: "Create video call Ovok-user access"
description: "# Create Video Call User Access"
---

# Create video call Ovok-user access

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method post">POST</span> <code className="endpoint-hero__path">{"/video-call/livekit/user-access/{appointmentId}"}</code></div>
</div>

<ApiBase inline={false} />

</div>

# Create Video Call User Access

Generate a Livekit video call access token for an authenticated Ovok user (Practitioner or Patient).
<br />The caller must be a logged-in Ovok user. Practitioners are granted room admin privileges automatically. Patients must have been explicitly granted access permission by a Practitioner before they can join.

## Path Parameters

| Parameter       | Type     | Description                  |
| --------------- | -------- | ---------------------------- |
| `appointmentId` | `string` | UUID of the FHIR Appointment |

## Example cURL request

```bash
curl -X POST \
 --url 'https://api.staging.ovok.com/video-call/livekit/user-access/5e505642-9024-474d-9434-e5a44f505cc5' \
 -H 'Authorization: Bearer <token>'
```

## Response

```json
{
  "videoCallUrl": "https://livekit-app.example.com/room?token=eyJ...#passphrase",
  "livekitJwt": "eyJ...",
  "passphrase": "room-passphrase"
}
```

**Notes:**
- **Practitioners** can always join and are set as room admin.
- **Patients** require a prior access permission grant from a Practitioner; otherwise a `401 Unauthorized` is returned.
- **RelatedPerson** profiles are not permitted and receive a `401 Unauthorized`.
- Returns `400 Bad Request` if the authenticated user cannot be resolved.



## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `appointmentId` | path | `string` | **yes** | Appointment ID. |



## Responses

| Code | Description |
| --- | --- |
| `201` | Video call Ovok-user access. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `201` → `ResponseLivekitVideoCallAccessDto` (`application/json`)

- `videoCallUrl`: `string` **(required)** — URL to join video call.
- `livekitJwt`: `string` **(required)** — LiveKit JWT.
- `passphrase`: `string` **(required)** — Passphrase for video call.

**Example**

```json
{
  "videoCallUrl": "https://call.ovok.online/room?token=example.jwt.eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3OTEwMzk4NzYsImV4cCI6MTc5MTA0MzQ3Nn0.taVwIGrk1BB1InLcw3QMs9ni4hIh6XspORnJczusgnI#m_pmt6dt0fLWkVeBj8X6",
  "livekitJwt": "example.jwt.eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3OTEwMzk4NzYsImV4cCI6MTc5MTA0MzQ3Nn0.taVwIGrk1BB1InLcw3QMs9ni4hIh6XspORnJczusgnI",
  "passphrase": "m_pmt6dt0fLWkVeBj8X6"
}
```
