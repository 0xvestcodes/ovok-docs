---
title: "Remove a resident's Signals threshold"
sidebar_label: "Remove a resident's Signals threshold"
description: "The resident stops being alerted on that code (422 `signals_code_invalid` for a malformed one). Needs a `reason`, as `?reason=` or in the body (422 when neither"
---

# Remove a resident's Signals threshold

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method delete">DELETE</span> <code className="endpoint-hero__path">{"/v1/signals/patients/{patientId}/thresholds/{code}"}</code></div>
</div>

<ApiBase inline={false} />

</div>

The resident stops being alerted on that code (422 `signals_code_invalid` for a malformed one). Needs a `reason`, as `?reason=` or in the body (422 when neither has one). 404 when the code has no threshold; 409 and 503 as for PUT. Recorded as a Provenance.


## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `patientId` | path | `string` | **yes** |  |
| `code` | path | `string` | **yes** |  |
| `reason` | query | `string` | no |  |


## Request body

**Content-Type:** `application/json`

- `reason`: `string`


## Responses

| Code | Description |
| --- | --- |
| `204` | Success. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |
