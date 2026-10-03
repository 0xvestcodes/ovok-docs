---
title: "List change history"
sidebar_label: "List change history"
description: "Returns a paginated list of audit rows showing every user-initiated change across the platform — threshold updates, location changes, resident status changes, a"
---

# List change history

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/slim/change-history"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Returns a paginated list of audit rows showing every user-initiated change across the platform — threshold updates, location changes, resident status changes, and resource creations.

**Source of truth:** FHIR resource version history (`_history`). Each row corresponds to a single logical user action; cascade-driven downstream versions (e.g. patient thresholds recomputed after an org threshold change) are collapsed into the parent row and do not appear as separate entries.

**Filters:** all query params are optional and AND together. Multi-value filters (`type`, `userId`, `residentId`, `deviceId`, `locationId`, `zoneId`) can be supplied as repeated query params.

**Access:** restricted to `Admin` and `System Owner` access policies (anyone with `Provenance:read`). Standard users do not see the change history.

**Stub status:** the endpoint contract is final but the implementation returns an empty page until the vHistory aggregation lands.



## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `page` | query | `string` | no |  |
| `count` | query | `string` | no |  |
| `types` | query | `—` | no | Filter by one or more change types. Omit to include every type — the dashboard shows everything by default. |
| `scope` | query | `string` | no | Resident-level vs administration-level filter. `all` returns every row the actor is allowed to see (default — used by the resident change-history page). `global` narrows to project-wide events such as org-threshold edits — used by the administration change-history page. |
| `userId` | query | `string` | no | Filter by the practitioner who made the change. |
| `residentId` | query | `string` | no | Filter by the resident (patient) affected by the change. |
| `deviceId` | query | `string` | no | Filter by the device affected by the change. |
| `locationId` | query | `string` | no | Filter by the location affected by the change. |
| `zoneId` | query | `string` | no | Filter by the zone (organization) affected by the change. |
| `startDate` | query | `string` | no | Only include changes recorded at or after this ISO timestamp. Defaults to 30 days ago when omitted. |
| `endDate` | query | `string` | no | Only include changes recorded at or before this ISO timestamp. |



## Responses

| Code | Description |
| --- | --- |
| `200` | Change history rows retrieved successfully. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `SlimChangeHistoryResponseDto` (`application/json`)

- `total`: `number` **(required)** — Total number of matching rows across all pages.
- `page`: `number` **(required)** — Zero-based page index returned.
- `count`: `number` **(required)** — Number of rows returned in this page.
- `resources`: `object[]` **(required)**
  - `id`: `string` **(required)** — Stable identifier for this audit row — the Medplum Provenance id.
  - `type`: `string` **(required)**
  - `user`: `string` **(required)** — Actor's display name. Empty string if the Provenance has no display.
  - `residentId`: `string` **(required)** — Resident (patient) id affected by the change, or empty when not applicable.
  - `deviceId`: `string` **(required)** — Device id affected by the change, or empty when not applicable.
  - `time`: `string` **(required)** — ISO timestamp when the change was recorded.
  - `details`: `object` **(required)** — i18n key + interpolation values. Frontend resolves `key` against its translation catalogue.

**Example**

```json
{
  "total": 0,
  "page": 0,
  "count": 50,
  "resources": []
}
```
