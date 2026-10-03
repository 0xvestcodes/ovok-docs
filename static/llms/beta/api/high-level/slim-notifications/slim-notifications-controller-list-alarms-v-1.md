---
title: "The alarm notification feed"
sidebar_label: "The alarm notification feed"
description: "The project's device alarms and attention presses: the notifications a sender such as Kinderspitex decides and ovok only transports. One row per alarm episode, "
---

# The alarm notification feed

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/slim/notifications/alarms"}</code></div>
</div>

<ApiBase inline={false} />

</div>

The project's device alarms and attention presses: the notifications a sender such as Kinderspitex decides and ovok only transports. One row per alarm episode, CommunicationRequest-backed, and acknowledged like out-of-bed, with `PATCH /v1/slim/notifications/{id}/ack`.

Filters: `type` (`deviceAlarm`, `attention`; both when absent), `severity` (`RED`, `YELLOW`, `ATTENTION`, as the sender coded the alarm), `status` (`active` by default, `completed` once acknowledged), `patient`, `device`, and a `startDate`/`endDate` window. Pages with `page` and `count`. `sort` orders by event time, `newest` (default) or `oldest` first.

Each row's `alarm` carries the sender's own alarm id (`episodeId`), its severity, type and text, so a sender can match an acknowledgement back to its own record.

Out-of-bed is on `/v1/slim/notifications/oob`. Vital-sign alerts, which Signals decides, are on `/v1/slim/notifications/medical`.


## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `patient` | query | `string` | no | Patient id or reference (Patient/&#123;id&#125;) |
| `device` | query | `string` | no | Device id or reference (Device/&#123;id&#125;) |
| `project` | query | `string` | no | project is ignored for scoping; server uses auth token project only. |
| `status` | query | `string` | no |  |
| `startDate` | query | `string` | no | Inclusive lower bound, as an ISO 8601 UTC instant. Honoured to the millisecond — the server does not re-bucket it to a calendar day in any timezone. Binds to activity time (_lastUpdated) when status=active, otherwise to event time (authoredOn). |
| `endDate` | query | `string` | no | Inclusive upper bound, as an ISO 8601 UTC instant. Honoured to the millisecond — the server does not re-bucket it to a calendar day in any timezone. Binds to activity time (_lastUpdated) when status=active, otherwise to event time (authoredOn). |
| `page` | query | `string` | no |  |
| `count` | query | `string` | no |  |
| `type` | query | `string` | no | Comma-separated: deviceAlarm, attention. Both when absent. |
| `severity` | query | `string` | no | Comma-separated: RED, YELLOW, ATTENTION, as the sender coded the alarm. Every severity when absent. |
| `sort` | query | `string` | no | Order by event time (occurrenceDateTime, then authoredOn): newest or oldest first. |



## Responses

| Code | Description |
| --- | --- |
| `200` | Alarm notifications retrieved successfully. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `SlimNotificationsResponseDto` (`application/json`)

- `total`: `number` **(required)**
- `page`: `number` **(required)**
- `count`: `number` **(required)**
- `resources`: `object[]` **(required)**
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
  - `authoredOn`: `string`
  - `alertCount`: `integer`
  - `occurrenceDateTime`: `string`
  - `episodeEndedAt`: `string`
  - `effectiveTimestamp`: `string`
  - `latestObservationTimestamp`: `string`
  - `alarm`: `object` **(required)**
- `truncated`: `object` **(required)**
  - `reason`: `string` **(required)**
  - `limit`: `number` **(required)**

**Example**

```json
{
  "total": 2,
  "page": 0,
  "count": 20,
  "truncated": null,
  "resources": [
    {
      "commId": "2adae28d-6664-74a9-3f4c-cad5f551ce1e",
      "status": "active",
      "authoredOn": {},
      "type": "hr"
    }
  ]
}
```
