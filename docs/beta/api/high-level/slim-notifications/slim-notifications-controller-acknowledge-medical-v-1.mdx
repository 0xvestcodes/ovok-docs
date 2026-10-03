---
title: "Acknowledge one HR/BR notification"
sidebar_label: "Acknowledge one HR/BR notification"
description: "Marks one medical notification seen, so it leaves the bell."
---

# Acknowledge one HR/BR notification

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method post">POST</span> <code className="endpoint-hero__path">{"/v1/slim/notifications/medical/{episodeId}/ack"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Marks one medical notification seen, so it leaves the bell.

The write goes to Signals, which owns medical episodes — no CommunicationRequest is created, updated or completed by this route. Acknowledging is terminal there: the episode closes with reason `ACKNOWLEDGED`, so a resident who is still breaching opens a new episode on their next reading and the bell rings again. Repeating the call is safe and changes nothing.

Returns the acknowledged row, already carrying its new acknowledgement and closed status, so a client can replace its list entry without refetching.

Scoped to the caller's project on both sides, and proven before the write: the episode is read with the caller's project first, and the resolved resident is re-asserted into that project independently. An episode belonging to another project answers 404, identically to one that does not exist.

`acknowledgedBy` identifies ovok to Signals, not the practitioner — Signals has no on-behalf-of field. Do not render it as a person's name.

Answers 409 when the project's Signals tenant has episodic alerts switched off, because the remedy is a tenant setting rather than a different id.

Answers 503 with `{ error: 'signals_unavailable', message, retryAfterSec }` when Signals cannot be reached, at either the read gate or the write — the acknowledgement did not happen and the call is safe to repeat.


## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `episodeId` | path | `string` | **yes** |  |



## Responses

| Code | Description |
| --- | --- |
| `200` | The notification, now acknowledged. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `SlimMedicalNotificationAckResponseDto` (`application/json`)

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
