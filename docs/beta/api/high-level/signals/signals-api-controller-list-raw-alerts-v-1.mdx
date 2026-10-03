---
title: "The Signals raw alert feed"
sidebar_label: "The Signals raw alert feed"
description: "The project's individual Signals alerts, newest first, without episodes: it works whether or not the project's `episodicAlerts` is on. An alert stays open for t"
---

# The Signals raw alert feed

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/signals/raw-alerts"}</code></div>
</div>

<ApiBase inline={false} />

</div>

The project's individual Signals alerts, newest first, without episodes: it works whether or not the project's `episodicAlerts` is on. An alert stays open for the caller until someone acknowledges it, so `acknowledged=false` is the worklist; `status` is Signals' own, ACTIVE while the reading breaches and RESOLVED once it recovered or was acknowledged. Rows of residents the caller can't read are dropped; a thinned page is topped up from up to three Signals pages, so it may still be shorter than `limit`: page until `nextCursor` is null. `patientId` is the Medplum Patient id (404 when the caller can't read the resident, 409 `signals_patient_not_enrolled` when they aren't in Signals yet), `codes` LOINC codes, comma separated, and `since` (inclusive) and `until` (exclusive) bound `createdAt`. 422 `signals_bad_request` when Signals refuses the query.


## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `status` | query | `string` | no |  |
| `acknowledged` | query | `string` | no |  |
| `patientId` | query | `string` | no |  |
| `codes` | query | `string` | no |  |
| `since` | query | `string` | no |  |
| `until` | query | `string` | no |  |
| `limit` | query | `integer` | no |  |
| `cursor` | query | `string` | no |  |



## Responses

| Code | Description |
| --- | --- |
| `200` | Success. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `SignalsRawAlertsResponseDto` (`application/json`)

- `items`: `object[]` **(required)**
  - `id`: `string` **(required)**
  - `patientId`: `string` **(required)**
  - `signalsPatientId`: `string` **(required)**
  - `code`: `string` **(required)**
  - `reason`: `string` **(required)**
  - `valueNumber`: `number` **(required)**
  - `valueString`: `string` **(required)**
  - `message`: `string` **(required)**
  - `observationId`: `string` **(required)**
  - `triggerCode`: `string` **(required)**
  - `triggerVersion`: `number` **(required)**
  - `status`: `string` **(required)**
  - `createdAt`: `string` **(required)**
  - `resolvedAt`: `string` **(required)**
  - `acknowledgedAt`: `string` **(required)**
  - `acknowledgedBy`: `string` **(required)**
  - `acknowledgedActor`: `object` **(required)**
- `nextCursor`: `string` **(required)**
