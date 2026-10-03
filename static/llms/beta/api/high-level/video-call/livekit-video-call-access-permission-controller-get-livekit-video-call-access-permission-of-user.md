---
title: "Fetch user's video call access permission"
sidebar_label: "Fetch user's video call access permission"
description: "This endpoint fetches video call access permission of the logged in user."
---

# Fetch user's video call access permission

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/video-call/livekit/access-permission/{appointmentId}"}</code></div>
</div>

<ApiBase inline={false} />

</div>

This endpoint fetches video call access permission of the logged in user.

## Example cURL request

```bash
curl -X POST \
 --url 'https://api.staging.ovok.com/video-call/livekit/user-access/87ea5dfc-8b8e-384d-8489-79496e706390' \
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
| `200` | User's video call access permission. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `ResponseLivekitVideoCallAccessPermissionDto` (`application/json`)

- `resourceType`: `string` — Resource Type.
- `id`: `string` **(required)** — Resource ID.
- `identifier`: `object[]` **(required)**
  - `system`: `string` — Communication request unique identifier system.
  - `value`: `string` — Communication request unique identifier value.
- `basedOn`: `string` **(required)** — ID of Appointment to which the video call access permission applies to.
- `status`: `string` **(required)** — Status of the video call access permission.
- `recipient`: `object[]` **(required)**
  - `reference`: `string` **(required)** — Reference of the video call participant.
  - `display`: `string` **(required)** — Name of the video call participant.
  - `identifier`: `object` **(required)**

**Example**

```json
{
  "resourceType": "CommunicationRequest",
  "id": "2adae28d-6664-74a9-3f4c-cad5f551ce1e",
  "basedOn": "2d05c593-246b-cb2d-aa32-1d075024c362",
  "status": "active",
  "identifier": [
    {
      "system": "https://api.ovok.com/fhir/StructureDefinition/communication-request-type",
      "value": "video-call-access"
    }
  ],
  "recipient": [
    {
      "reference": "Patient/de5c57ff-7257-57b0-13ab-aab6f5f91498",
      "display": "Max Mustermann",
      "identifier": {
        "system": "https://api.ovok.com/fhir/StructureDefinition/user-email",
        "value": "max.mustermann@example.com"
      }
    }
  ]
}
```
