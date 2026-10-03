---
title: "Change the project's Signals settings"
sidebar_label: "Change the project's Signals settings"
description: "Only the settings given change. `episodicAlerts` needs a project admin; `throttleLimit` and `synchronousMode` a Super Admin (403 otherwise; a ClientApplication "
---

# Change the project's Signals settings

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method patch">PATCH</span> <code className="endpoint-hero__path">{"/v1/signals/settings"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Only the settings given change. `episodicAlerts` needs a project admin; `throttleLimit` and `synchronousMode` a Super Admin (403 otherwise; a ClientApplication never qualifies). Switching `episodicAlerts` off or lowering `throttleLimit` (0 is unlimited; a move to or from the default, null, counts as lower) also needs `signals_silence:update` (403) and a `reason` (422). 409 `signals_shared_tenant` when the project uses the shared tenant, whose settings every project on it shares. Recorded as a Provenance on the Project with the values before and after; if the record fails the change is undone (503 `signals_audit_failed`, or `signals_undo_failed` when the undo fails too). 409 while another settings change runs.



## Request body

**Content-Type:** `application/json`

- `episodicAlerts`: `boolean`
- `synchronousMode`: `boolean`
- `throttleLimit`: `integer`
- `reason`: `string`


## Responses

| Code | Description |
| --- | --- |
| `200` | Success. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `SignalsSettingsResponseDto` (`application/json`)

- `tenant`: `string` **(required)**
- `settings`: `object` **(required)**
  - `episodicAlerts`: `boolean` **(required)**
  - `synchronousMode`: `boolean` **(required)**
  - `throttleLimit`: `integer` **(required)**
