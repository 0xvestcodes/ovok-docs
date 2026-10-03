---
title: "The HR/BR notification feed"
sidebar_label: "The HR/BR notification feed"
description: "The project's medical notifications, newest first, cursor-paged."
---

# The HR/BR notification feed

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/slim/notifications/medical"}</code></div>
</div>

<ApiBase inline={false} />

</div>

The project's medical notifications, newest first, cursor-paged.

One row per clinical event rather than per breach: a run of readings outside the band is a single episode that closes on recovery. Each row carries the Signals episode and its aggregates, plus the resident context Signals does not hold — resident, room and bed, device serial, zone — and an `episode.id` that opens `/v1/slim/notifications/medical/{episodeId}` for the full value history.

Out-of-bed is NOT here. Its evaluation and its records live in ovok and are served by `/v1/slim/notifications`, so the two feeds never double-count one event.

Page until `nextCursor` is null, not until a short page arrives: rows whose resident cannot be resolved into this project are dropped after Signals has counted them.

Scoped to the caller's project on both sides. A resident carrying no Signals project stamp matches no project and is absent from this feed rather than appearing in another home's — which also means a tenant that has not run the Signals metadata backfill reads as empty.

HR/BR thresholds and evaluation live in Signals; this endpoint transports the result and does not re-derive any clinical value.

Each row carries `episode.firedBand` — the band the episode was actually JUDGED under, reconstructed from Signals' own configuration history at the trigger version stamped on the episode. It is not the resident's current band, so editing a threshold does not rewrite what a past alert says happened. `min` and `max` are separately nullable (a band can be one-sided), and `firedBand` itself is null — present, never omitted — when the band cannot be established: no configuration history for that trigger, an episode older than the audit trail, or a lookup that failed. A null band never fails the read.

`patient` narrows the feed to one resident, given as a Medplum `Patient.id` — the same id a row hands back as the resident context's `patientId`. It narrows and does not scope: the project is still resolved from the caller's session and still decides what is visible. A resident who cannot be resolved, or who belongs to another project, answers 404 rather than falling back to the unfiltered page.

`codes` narrows the feed to these LOINC codes, comma separated (`8867-4,9279-1`, at most 32; perfusion index is `PI`, the key Signals stores it under). It is forwarded to Signals as its own `codes` filter, so Signals does the filtering. Omit it for every medical code; out-of-bed (103214-3) is never in this feed. A malformed list answers 422.


## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `status` | query | `string` | no | OPEN or CLOSED. Omit for both. |
| `since` | query | `string` | no | Only episodes opened at or after this instant (ISO 8601). |
| `acknowledged` | query | `string` | no | true for acknowledged only, false for unacknowledged only. |
| `patient` | query | `string` | no | Only this resident’s episodes. A Medplum Patient id. |
| `codes` | query | `string` | no | Only these LOINC codes, comma separated (e.g. 8867-4,9279-1; PI for perfusion index). Omit for every medical code. |
| `limit` | query | `string` | no |  |
| `cursor` | query | `string` | no | The previous page’s nextCursor. |



## Responses

| Code | Description |
| --- | --- |
| `200` | A page of medical notifications. |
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
