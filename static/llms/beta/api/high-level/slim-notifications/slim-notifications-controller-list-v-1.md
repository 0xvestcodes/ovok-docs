---
title: "List notifications"
sidebar_label: "List notifications"
description: "# List Notifications"
---

# List notifications

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/slim/notifications"}</code></div>
</div>

<ApiBase inline={false} />

</div>

# List Notifications

Returns formatted notification entries derived from Signals CommunicationRequests. Includes decoded value/message/payload, type (hr/br/outOfBed), subject, and location. Supports filtering by patient, project, status, type, and a date window. Results are paginated using `page` and `count`.

Pagination is capped at the first 1,000 results, and the cap is server-configurable. Requests where `page * count` reaches the cap resolve to an empty page instead of an error — `resources: []`, `total` clamped to the cap, and `truncated: { reason: "result-cap", limit: <cap> }` so the caller can tell the ceiling from a genuine end of list. The cap is a ceiling on how deep this surface will page, not a count of what exists: before roadmap issue #1125 it sat at 10,000 and tenants holding 1.9 M, 944 k and 407 k requests all reported `total: 10000`, advertising hundreds of pages of history no request could actually walk.

## Date window

`startDate` and `endDate` are ISO 8601 UTC instants, and both are **inclusive**. Each is used exactly as sent, to the millisecond: the server does not re-bucket either bound to a calendar day in the project timezone (or any other), so a one-hour window selects one hour and a window entirely in the future returns nothing.

Which timestamp the window selects depends on `status`, and the list is sorted on the same field:

| `status`             | Field                        | Meaning                                    |
| -------------------- | ---------------------------- | ------------------------------------------ |
| `active`             | `_lastUpdated`               | activity time — when the alert last ticked |
| anything else        | `authored` (`authoredOn`)    | event time — when the alert was raised     |

An active alert therefore stays in a window it is still ticking inside, even when it was first raised before the window opened (roadmap issue #874).

Either bound may be omitted; the range is then open on that side. A missing `startDate` falls back to a default lookback — one year for `status=active`, 30 days otherwise. There is no cap on how wide the window may be.

The `total` field is an exact count, not an estimate: it comes from a separate Medplum search against the same filter as the page query, with `_total=accurate` and `_count=1` ([Medplum paginated search](https://www.medplum.com/docs/search/paginated-search)). It therefore does not depend on `page` or `count` — every page of a given query reports the same number. The count is cached per project and filter for 15 seconds, so a page walk through the list pays for one accurate count rather than one per page (roadmap issue #982).

`total` counts the CommunicationRequests Medplum matches, which is an upper bound on the rows this endpoint returns rather than a count of them — requests whose notification type cannot be resolved are dropped after the fetch — and it is clamped to the pagination ceiling described above. Size the pager from it; do not treat it as a promise of how many rows a full page walk yields. If the count lookup itself fails, the field reports `0` while the page's rows still render normally.

When `type` is set, the filter is applied to the `CommunicationRequest` search itself: each value becomes a token on the `identifier` search parameter under the system `https://api.ovok.com/identifier/NotificationType`, stamped on the request when it is minted. `hr`, `br`, and `outOfBed` are the token values, identical to the values accepted on the query string. Multiple values are sent as a single comma-separated `identifier` parameter, which FHIR evaluates as OR, so `type=hr,br` returns heart-rate and respiratory-rate notifications together.

No `Observation` search is issued for this route and no `_include` or `_revinclude` is used. `total` and the returned rows both count `CommunicationRequest`s; `Patient` and `Location` details are hydrated by separate bulk `_id` searches for each batch of requests. The LOINC code of the triggering observation is read out of each request's payload when the row is built — it is never a search parameter.

A page is assembled from one or more Medplum searches rather than one. Rows are filtered after they are fetched — a CommunicationRequest whose notification type cannot be resolved, or that carries no `commId`, is discarded — so a single search for `count` requests can come back with fewer than `count` usable rows. The server compensates with a top-up loop: each pass fetches `max(count, 50)` raw requests with `_total=none`, maps them, and advances `_offset` by the number of requests that batch returned, not by the number that survived filtering. Paging is by `_offset` alone; `Bundle.link` is not consulted. The loop stops once the requested slice is full, or as soon as a batch comes back empty or shorter than requested, which marks the end of the result set.

Each request also has a raw-row scan budget (server-configurable, defaulting to the previous 80 batches x 50 rows so existing tuning is preserved). It counts raw rows rather than batches on purpose: a batch fuse consumed `max(count, 50)` rows per scan, so the same logical row 4,000 was reachable at `count=100` but not at `count=25` — whether an alert existed depended on the page size the caller chose, which is the defect roadmap issue #982 was closed for re-arriving at a different boundary. A row budget is invariant across page sizes. When the budget is spent the server returns whatever rows it has collected and says so: `truncated: { reason: "scan-budget", limit: <rows> }` rather than going silently short. A response can therefore carry fewer than `count` rows while `total` still reports further matches — but a caller can now tell "there are no more rows" from "I stopped looking", which is what an export needs in order not to read a truncated history as a complete one (roadmap issue #1102). A request at or beyond the result cap reports `truncated: { reason: "result-cap", limit: <cap> }` for the same reason. `truncated` is `null` — present, never omitted — when the page is complete.

Out-of-bed rows are returned in full: every matching CommunicationRequest is included, with no per-resident folding of repeat entries. An out-of-bed episode is nonetheless one row rather than one per presence tick — the server reuses the resident's open out-of-bed CommunicationRequest and advances it in place, so the row count tracks episodes, not ticks. A resident with several episodes inside the window can therefore have several rows, and a `status=active` read can return more than one of them for the same resident: an episode that has ended but not yet been acknowledged stays `active`, carrying an end-of-episode marker rather than a terminal status. `GET /v1/slim/notifications/oob` serves these rows at their own address, taking the same filters as this route minus `type`.



## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `patient` | query | `string` | no | Patient id or reference (Patient/&#123;id&#125;) |
| `device` | query | `string` | no | Device id or reference (Device/&#123;id&#125;) |
| `project` | query | `string` | no | project is ignored for scoping; server uses auth token project only. |
| `status` | query | `string` | no |  |
| `type` | query | `string` | no | Comma-separated list of notification types |
| `startDate` | query | `string` | no | Inclusive lower bound, as an ISO 8601 UTC instant. Honoured to the millisecond — the server does not re-bucket it to a calendar day in any timezone. Binds to activity time (_lastUpdated) when status=active, otherwise to event time (authoredOn). |
| `endDate` | query | `string` | no | Inclusive upper bound, as an ISO 8601 UTC instant. Honoured to the millisecond — the server does not re-bucket it to a calendar day in any timezone. Binds to activity time (_lastUpdated) when status=active, otherwise to event time (authoredOn). |
| `page` | query | `string` | no |  |
| `count` | query | `string` | no |  |



## Responses

| Code | Description |
| --- | --- |
| `200` | Notifications retrieved successfully. |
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
