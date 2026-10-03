---
title: "Recent HR/BR notifications (sidebar bell)"
sidebar_label: "Recent HR/BR notifications (sidebar bell)"
description: "The newest unacknowledged medical episodes for the project, open and closed, read from Signals."
---

# Recent HR/BR notifications (sidebar bell)

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/slim/notifications/recent/medical"}</code></div>
</div>

<ApiBase inline={false} />

</div>

The newest unacknowledged medical episodes for the project, open and closed, read from Signals.

The bell counterpart to `/v1/slim/notifications/medical`: the same row shape, but the filter is the server's rather than the caller's — unacknowledged, open or closed, newest first, capped at `count`. This matches `/v1/slim/notifications/recent/oob`: a closed episode stays in the bell until a practitioner acknowledges it, and an acknowledged one leaves. Each row's `status` (OPEN or CLOSED) says whether the episode is still running.

Out-of-bed is NOT here; read `/v1/slim/notifications/recent/oob` for that, so the two bells never double-count one event.

`nextCursor` is populated when more unacknowledged episodes exist beyond the cap. A bell should ignore it — the field is present because the row shape is shared with the paged feed.

Scoped to the caller's project on both sides. A resident carrying no Signals project stamp is absent rather than appearing in another home's bell, which also means a tenant that has not run the Signals metadata backfill reads as empty.


## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `count` | query | `integer` | no |  |



## Responses

| Code | Description |
| --- | --- |
| `200` | The newest unacknowledged medical notifications, open and closed. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `SlimMedicalNotificationsResponseDto` (`application/json`)

A page of the project’s HR/BR notification feed, newest first.

- `items`: `object[]` **(required)**
  - `episode`: `object` **(required)**
  - `carehub`: `object` **(required)**
  - `acknowledgement`: `object` **(required)**
- `nextCursor`: `string` **(required)**
