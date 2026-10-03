---
title: "Fetch user's video call Appointments"
sidebar_label: "Fetch user's video call Appointments"
description: "This endpoint fetches video call Appointment resources of the logged in user."
---

# Fetch user's video call Appointments

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/video-call/livekit/appointment"}</code></div>
</div>

<ApiBase inline={false} />

</div>

This endpoint fetches video call Appointment resources of the logged in user.

## Example cURL request

```bash
curl -X GET \
 --url 'https://api.staging.ovok.com/video-call/livekit/appointment?startDate=2026-10-03T12:10:21Z&endDate=le2026-10-04T12:10:21Z' \
 -H 'Authorization: Bearer example.jwt.eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3OTEwMjk0MjEsImV4cCI6MTc5MTAzMzAyMX0.4VdxHjkMvjngnGk20l6kSA1VhzWLqQt32WGkUvddPwk' \
 -H 'Content-Type: application/json'
}'
```



## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `startDate` | query | `string` | no | Video call appointment start date. |
| `endDate` | query | `string` | no | Video call appointment end date. |



## Responses

| Code | Description |
| --- | --- |
| `200` | User's video call Appointments. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `ResponseBodyLivekitVideoCallAppointmentArrayDto` (`application/json`)

Array of `object`:

- `id`: `string` **(required)** — Appointment ID.
- `resourceType`: `string` — Appointment resource type.
- `status`: `string` **(required)** — Appointment status.
- `start`: `string` **(required)** — Start date-time of the video call appointment.     ATTENTION: Start date is provided in UTC+0 (GMT+0) time.
- `end`: `string` **(required)** — End date-time of the video call appointment.     ATTENTION: End date is provided in UTC+0 (GMT+0) time.
- `comment`: `string` **(required)** — Title of the video call appointment.
- `description`: `string` — Brief description of the video call appointment.
- `videoCallParticipants`: `object[]` **(required)**
- `passphrase`: `string` **(required)** — Passphrase for the video call appointment.

**Example**

```json
[
  {
    "status": "booked",
    "start": {},
    "end": {},
    "description": "Check-up appointment",
    "videoCallParticipants": [
      {
        "email": "max.mustermann@example.com",
        "name": "Max Mustermann",
        "status": "accepted",
        "profileRef": "Practitioner/cd495e76-8385-ecb1-00a6-7e0381de4e42"
      }
    ],
    "passphrase": "8p9d8ry1UH"
  }
]
```
