---
title: "Acknowledge a Signals alert"
sidebar_label: "Acknowledge a Signals alert"
description: "Acknowledging closes the episode; the next breaching reading opens a new one. Needs update access to the resident (403 when the caller can only read it, 404 whe"
---

# Acknowledge a Signals alert

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method post">POST</span> <code className="endpoint-hero__path">{"/v1/signals/alerts/{episodeId}/ack"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Acknowledging closes the episode; the next breaching reading opens a new one. Needs update access to the resident (403 when the caller can only read it, 404 when not even that), and a person profile to record it against (403 for a ClientApplication, before anything is written). Idempotent: an episode already acknowledged isn't acked again. Recorded as a Provenance, written first: 503 `signals_audit_failed` means nothing was acked, and a failed ack removes the record. 409 while another ack of the same episode runs.


## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `episodeId` | path | `string` | **yes** |  |



## Responses

| Code | Description |
| --- | --- |
| `200` | Success. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `SignalsAlertResponseDto` (`application/json`)

- `id`: `string` **(required)**
- `patientId`: `string` **(required)**
- `signalsPatientId`: `string` **(required)**
- `code`: `string` **(required)**
- `status`: `string` **(required)**

_Additional properties allowed._
