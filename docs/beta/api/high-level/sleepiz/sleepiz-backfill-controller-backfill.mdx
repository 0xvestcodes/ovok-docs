---
title: "Backfill missed Sleepiz nights from the Sleepiz public API"
sidebar_label: "Backfill missed Sleepiz nights from the Sleepiz public API"
description: "Pulls each night from `from` to `to` (inclusive, YYYY-MM-DD, completed nights only, at most 7 per call) for one Sleepiz device of the caller's project and route"
---

# Backfill missed Sleepiz nights from the Sleepiz public API

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method post">POST</span> <code className="endpoint-hero__path">{"/sleepiz/backfill"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Pulls each night from `from` to `to` (inclusive, YYYY-MM-DD, completed nights only, at most 7 per call) for one Sleepiz device of the caller's project and routes it through the live ingest path. Idempotent: re-running the same device and range writes no duplicate Observations. Each night reports `posted`, `no_recording`, `no_deployment` or `error`; one night failing does not stop the others. 403 for a device of another project, 409 when the device has no assigned resident, 503 when the Sleepiz credentials are not configured.



## Request body

**Content-Type:** `application/json`

- `serialNumber`: `string` **(required)**
- `from`: `string` **(required)**
- `to`: `string` **(required)**


## Responses

| Code | Description |
| --- | --- |
| `200` | Success. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |
