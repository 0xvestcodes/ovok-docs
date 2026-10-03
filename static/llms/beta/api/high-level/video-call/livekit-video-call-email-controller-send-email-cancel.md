---
title: "Send emails: video call cancellation"
sidebar_label: "Send emails: video call cancellation"
description: "This endpoint sends cancellation emails to video call Appointment participants."
---

# Send emails: video call cancellation

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method post">POST</span> <code className="endpoint-hero__path">{"/video-call/livekit/mail/cancel"}</code></div>
</div>

<ApiBase inline={false} />

</div>

This endpoint sends cancellation emails to video call Appointment participants.
If the logged in user who initiates the call is a participant, they do not receive an email.

## Example cURL request

```bash
curl -X POST \
 --url 'https://api.staging.ovok.com/video-call/livekit/mail/cancel' \
 -H 'Authorization: Bearer example.jwt.eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3OTEwMjk0MjEsImV4cCI6MTc5MTAzMzAyMX0.4VdxHjkMvjngnGk20l6kSA1VhzWLqQt32WGkUvddPwk' \
 -H 'Content-Type: application/json' \
 -d '{
    "appointmentId": "87ea5dfc-8b8e-384d-8489-79496e706390",
    "emailRecipients": [{
        "email": "max.mustermann@example.com",
        "profileRef": "Patient/87ea5dfc-8b8e-384d-8489-79496e706390"
    }]
}'
```




## Request body

**Content-Type:** `application/json`

- `appointmentId`: `string` **(required)** — Video call Appointment ID.
- `emailRecipients`: `array` **(required)** — List of email recipients.


## Responses

| Code | Description |
| --- | --- |
| `201` | Summary of sent video call cancellation emails. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `201` → `ResponseBodyLivekitVideoCallMailDto` (`application/json`)

- `appointmentId`: `string` **(required)** — Video call Appointment ID.
- `emailRecipientsResult`: `object[]` **(required)**
  - `email`: `string` **(required)** — Participant email.
  - `profileRef`: `string` **(required)** — Reference to participant resource.
  - `isEmailSent`: `boolean` **(required)** — Email sent status.

**Example**

```json
{
  "appointmentId": "87ea5dfc-8b8e-384d-8489-79496e706390",
  "emailRecipientsResult": [
    {
      "email": "max.mustermann@example.com",
      "profileRef": "Patient/de5c57ff-7257-57b0-13ab-aab6f5f91498",
      "isEmailSent": true
    }
  ]
}
```
