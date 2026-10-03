---
title: "One HR/BR notification with its full value history"
sidebar_label: "One HR/BR notification with its full value history"
description: "The detail behind one medical notification, addressed by the episode id a feed row carries."
---

# One HR/BR notification with its full value history

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/slim/notifications/medical/{episodeId}"}</code></div>
</div>

<ApiBase inline={false} />

</div>

The detail behind one medical notification, addressed by the episode id a feed row carries.

Returns the Signals episode unchanged — status, open/close times and reason, aggregates, and every reading recorded while it ran — plus the resident context Signals does not hold: resident, room and bed, device serial, and zone. Check `episode.truncated`: a very long episode returns a capped series and says so.

Scoped to the caller's project on both sides. An episode belonging to another project answers 404, identically to one that does not exist.

A 404 means the id: unknown, or not this project's. It never means Signals is down. While Signals is unreachable this route answers 503 with `{ error: 'signals_unavailable', message, retryAfterSec }` — the same body the feed and the bell answer — so a client can retry rather than delete the row it was opening.

HR/BR thresholds and evaluation live in Signals; this endpoint transports the result and does not re-derive any clinical value.

Each row carries `episode.firedBand` — the band the episode was actually JUDGED under, reconstructed from Signals' own configuration history at the trigger version stamped on the episode. It is not the resident's current band, so editing a threshold does not rewrite what a past alert says happened. `min` and `max` are separately nullable (a band can be one-sided), and `firedBand` itself is null — present, never omitted — when the band cannot be established: no configuration history for that trigger, an episode older than the audit trail, or a lookup that failed. A null band never fails the read.


## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `episodeId` | path | `string` | **yes** |  |



## Responses

| Code | Description |
| --- | --- |
| `200` | The episode and its resident context. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `SlimMedicalNotificationDetailDto` (`application/json`)

One HR/BR episode with its full value history plus the resident context Signals does not hold.

- `episode`: `object` **(required)**
  - `id`: `string` **(required)**
  - `patientId`: `string` **(required)**
  - `code`: `string` **(required)**
  - `system`: `string` **(required)**
  - `display`: `string` **(required)**
  - `status`: `string` **(required)**
  - `openedAt`: `string` **(required)**
  - `closedAt`: `string` **(required)**
  - `closeReason`: `string` **(required)**
  - `lastSampleAt`: `string` **(required)**
  - `durationMs`: `number` **(required)**
  - `observationCount`: `number` **(required)**
  - `firingCount`: `number` **(required)**
  - `minValue`: `number` **(required)**
  - `maxValue`: `number` **(required)**
  - `avgValue`: `number` **(required)**
  - `lastValue`: `number` **(required)**
  - `peakValue`: `number` **(required)**
  - `peakAt`: `string` **(required)**
  - `lastFiringValue`: `number` **(required)**
  - `lastFiringAt`: `string` **(required)**
  - `lastObservationId`: `string` **(required)**
  - `firedBand`: `object` **(required)**
  - `values`: `object[]` **(required)**
  - `truncated`: `boolean` **(required)**
- `carehub`: `object` **(required)**
  - `patientId`: `string` **(required)**
  - `patientName`: `string` **(required)**
  - `locationId`: `string` **(required)**
  - `locationName`: `string` **(required)**
  - `room`: `string` **(required)**
  - `bed`: `string` **(required)**
  - `floor`: `string` **(required)**
  - `deviceId`: `string` **(required)**
  - `deviceMedplumId`: `string` **(required)**
  - `deviceName`: `string` **(required)**
  - `organizationId`: `string` **(required)**
  - `organizationName`: `string` **(required)**
- `acknowledgement`: `object` **(required)**
  - `acknowledgedAt`: `string` **(required)**
  - `acknowledgedBy`: `string` **(required)**
  - `acknowledgedActor`: `object` **(required)**
