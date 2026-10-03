---
title: "Enable Signals for a patient"
sidebar_label: "Enable Signals for a patient"
description: "Provisions the Signals patient for an existing Patient, as `withSignals=true` does on create, all or nothing: the Patient is stamped with its Signals id only on"
---

# Enable Signals for a patient

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method post">POST</span> <code className="endpoint-hero__path">{"/fhir/Patient/{id}/$enable-signals"}</code></div>
  <div className="endpoint-hero__path-row"><span className="api-method post">POST</span> <code className="endpoint-hero__path">{"/fhir/R4/Patient/{id}/$enable-signals"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Provisions the Signals patient for an existing Patient, as `withSignals=true` does on create, all or nothing: the Patient is stamped with its Signals id only once Signals holds it with its triggers and an alert delivery route. Idempotent: a Patient already in Signals answers 200 with the same `signalsPatientId`, once any trigger or delivery route it lacks is completed. Needs `signals_config:update` and update access to the Patient (404 when the caller cannot read it). 409 while another enable or Signals mint of the Patient runs, or when the Patient kept changing; 503 `signals_mint_failed` when Signals could not provision it. Retry either: the Patient is stamped only once its enrolment is complete, and a retry completes what an earlier attempt left in Signals.


## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | `string` | **yes** |  |



## Responses

| Code | Description |
| --- | --- |
| `200` | Success. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `EnableSignalsResponseDto` (`application/json`)

- `patientId`: `string` **(required)**
- `signalsPatientId`: `string` **(required)**
- `enabled`: `boolean` **(required)**
