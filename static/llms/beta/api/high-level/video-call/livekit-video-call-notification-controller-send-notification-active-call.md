---
title: "Send notifications to video call participants"
sidebar_label: "Send notifications to video call participants"
description: "This endpoint sends notifications to video call participants to initiate the video call."
---

# Send notifications to video call participants

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method post">POST</span> <code className="endpoint-hero__path">{"/video-call/livekit/notification/active-call/{appointmentId}"}</code></div>
</div>

<ApiBase inline={false} />

</div>

This endpoint sends notifications to video call participants to initiate the video call.
An access permission (CommunicationRequest) is created as well, to allow the participants to join the video call on their own.

## Example cURL request

```bash
curl -X POST \
 --url 'https://api.staging.ovok.com/video-call/livekit/notification/active-call/87ea5dfc-8b8e-384d-8489-79496e706390' \
 -H 'Authorization: Bearer example.jwt.eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3OTEwMzk4NzYsImV4cCI6MTc5MTA0MzQ3Nn0.taVwIGrk1BB1InLcw3QMs9ni4hIh6XspORnJczusgnI' \
 -H 'Content-Type: application/json'
```



## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `appointmentId` | path | `string` | **yes** | Appointment ID. |



## Responses

| Code | Description |
| --- | --- |
| `200` | Outcome of process: Send notifications to video call participants. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `OperationOutcomeV2Dto` (`application/json`)

- `resourceType`: `string`
- `issue`: `object[]` **(required)**
  - `severity`: `string` **(required)** — Outcome severity.
  - `code`: `string` **(required)** — Code.
  - `details`: `object` **(required)** — Outcome details.

**Example**

```json
{
  "resourceType": "OperationOutcome",
  "issue": [
    {
      "severity": "information",
      "code": "informational",
      "details": {
        "text": "OK"
      }
    }
  ]
}
```
