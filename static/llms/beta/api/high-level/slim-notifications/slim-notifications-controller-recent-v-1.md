---
title: "Recent notifications (sidebar bell)"
sidebar_label: "Recent notifications (sidebar bell)"
description: "Read the newest N active notifications for the tenant, served purely from the Redis projection when warm. Falls back to a single tight-timeout Medplum search on"
---

# Recent notifications (sidebar bell)

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/slim/notifications/recent"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Read the newest N active notifications for the tenant, served purely from the Redis projection when warm. Falls back to a single tight-timeout Medplum search on cold cache or when the projection flag is off. Bounded at 50 rows; use `/v1/slim/notifications` for filtered / paginated / history queries.


## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `count` | query | `integer` | no |  |



## Responses

| Code | Description |
| --- | --- |
| `200` | Recent notifications retrieved successfully. |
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
