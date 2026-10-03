---
title: "Acknowledge notification"
sidebar_label: "Acknowledge notification"
description: "# Acknowledge Notification"
---

# Acknowledge notification

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method patch">PATCH</span> <code className="endpoint-hero__path">{"/v1/slim/notifications/{id}/ack"}</code></div>
</div>

<ApiBase inline={false} />

</div>

# Acknowledge Notification

Marks the specified CommunicationRequest notification as completed.



## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | `string` | **yes** |  |



## Responses

| Code | Description |
| --- | --- |
| `200` | Notification acknowledged successfully. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `SlimNotificationResponseDto` (`application/json`)

- `commId`: `string` **(required)**
- `patientId`: `string`
- `patientName`: `string`
- `deviceId`: `string`
- `deviceName`: `string`
- `deviceStatus`: `string`
- `locationId`: `string`
- `locationName`: `string`
- `color`: `string`
- `trigger`: `string`
- `type`: `string`
- `status`: `string`
- `details`: `object`
  - `threshold`: `number`
  - `value`: `number`
  - `level`: `string`
- `authoredOn`: `string`
- `alertCount`: `integer`
- `occurrenceDateTime`: `string`
- `episodeEndedAt`: `string`
- `effectiveTimestamp`: `string`
- `latestObservationTimestamp`: `string`
- `alarm`: `object` **(required)**
  - `episodeId`: `string` **(required)**
  - `severity`: `string` **(required)**
  - `type`: `string` **(required)**
  - `text`: `string` **(required)**

**Example**

```json
{
  "commId": "2adae28d-6664-74a9-3f4c-cad5f551ce1e",
  "patientId": "de5c57ff-7257-57b0-13ab-aab6f5f91498",
  "patientName": "Jane Doe",
  "deviceId": "a5a74a6d-f092-78b8-8cb6-ea23b7d7f257",
  "deviceName": "Sleepiz/300SM06",
  "deviceStatus": "active",
  "locationId": "d219c681-01f5-32de-10ad-d2cf42fb9dbe",
  "locationName": "Room 401",
  "color": "#E5254B",
  "trigger": "above",
  "type": "outOfBed",
  "status": "active",
  "details": {
    "threshold": 600,
    "value": 602,
    "level": "high"
  },
  "authoredOn": {},
  "alertCount": 5,
  "occurrenceDateTime": {},
  "effectiveTimestamp": {},
  "latestObservationTimestamp": {},
  "alarm": null
}
```
