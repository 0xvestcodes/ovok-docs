---
title: "Recent out-of-bed notifications (sidebar bell)"
sidebar_label: "Recent out-of-bed notifications (sidebar bell)"
description: "The newest active out-of-bed notifications for the tenant."
---

# Recent out-of-bed notifications (sidebar bell)

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/slim/notifications/recent/oob"}</code></div>
</div>

<ApiBase inline={false} />

</div>

The newest active out-of-bed notifications for the tenant.

The out-of-bed counterpart to `/v1/slim/notifications/recent`, and CommunicationRequest-backed because out-of-bed is evaluated and recorded in ovok rather than in Signals.

Served from the Redis projection when that window can be trusted to hold every out-of-bed row, and from a Medplum search pinned to out-of-bed when it cannot; `warm` and `source` report which happened. The distinction matters: the projection window is shared with HR/BR notifications and is bounded, so a burst of vital alerts can evict out-of-bed rows from it — this route falls back rather than under-report.

`total` counts the out-of-bed rows it is reporting on, not every notification type, so a `9+` badge counts what the list shows.


## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `count` | query | `integer` | no |  |



## Responses

| Code | Description |
| --- | --- |
| `200` | Recent out-of-bed notifications retrieved successfully. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `SlimNotificationsRecentResponseDto` (`application/json`)

- `recent`: `object[]` **(required)**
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
- `total`: `integer` **(required)**
- `warm`: `boolean` **(required)**
- `source`: `string` **(required)**

**Example**

```json
{
  "recent": [],
  "total": 0,
  "warm": true,
  "source": "redis"
}
```
