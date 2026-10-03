---
title: "Set a resident's Signals threshold"
sidebar_label: "Set a resident's Signals threshold"
description: "Sets the absolute band for one code, any code a reading can carry (LOINC, or MDC/keys like `PI`; 422 `signals_code_invalid` for a malformed one), as this reside"
---

# Set a resident's Signals threshold

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method put">PUT</span> <code className="endpoint-hero__path">{"/v1/signals/patients/{patientId}/thresholds/{code}"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Sets the absolute band for one code, any code a reading can carry (LOINC, or MDC/keys like `PI`; 422 `signals_code_invalid` for a malformed one), as this resident's own (`source: individual`): a band over an organization one overrides it for this resident. A change that makes it fire less (a lower `low`, a higher `high`, a bound removed) also needs `signals_silence:update` (403) and a `reason` (422). 409 `signals_threshold_not_editable` when the stored rule is one the list shows `editable: false`, and `signals_patient_not_enrolled` when the resident isn't in Signals yet. Every change is recorded as a Provenance, all or nothing: 503 `signals_audit_failed` (the record failed) or `signals_write_mismatch` (Signals saved another band) means the change was undone, so retry; `signals_undo_failed` means it stands unrecorded and is logged. 409 while another write to the same code runs.


## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `patientId` | path | `string` | **yes** |  |
| `code` | path | `string` | **yes** |  |


## Request body

**Content-Type:** `application/json`

- `low`: `number` **(required)**
- `high`: `number` **(required)**
- `reason`: `string` **(required)**


## Responses

| Code | Description |
| --- | --- |
| `200` | Success. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `SignalsThresholdResponseDto` (`application/json`)

- `code`: `string` **(required)**
- `low`: `number` **(required)**
- `high`: `number` **(required)**
- `editable`: `boolean` **(required)**
- `version`: `number` **(required)**
- `updatedAt`: `string` **(required)**
- `source`: `string` **(required)**
