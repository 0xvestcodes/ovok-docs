---
title: "Resolve device serial routing"
sidebar_label: "Resolve device serial routing"
description: "Returns, per serial, the manufacturer and model ingest resolves it to, and whether ingest accepts it at all (routable: false means ingest refuses the serial wit"
---

# Resolve device serial routing

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method post">POST</span> <code className="endpoint-hero__path">{"/v1/slim/device/routing"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Returns, per serial, the manufacturer and model ingest resolves it to, and whether ingest accepts it at all (routable: false means ingest refuses the serial with 400). Bare serials only: Masimo is never inferred from a serial.



## Request body

**Content-Type:** `application/json`

- `serials`: `array` **(required)**


## Responses

| Code | Description |
| --- | --- |
| `200` | Serial routing resolved. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `SlimDeviceRoutingResponseDto` (`application/json`)

- `resources`: `object[]` **(required)**
  - `serial`: `string` **(required)**
  - `manufacturer`: `string` **(required)**
  - `model`: `string` **(required)**
  - `routable`: `boolean` **(required)**

**Example**

```json
{
  "resources": [
    {
      "serial": "3001453",
      "manufacturer": "Sleepiz",
      "model": "OnePlus",
      "routable": true
    },
    {
      "serial": "MC1234567890",
      "manufacturer": "Maifar",
      "model": "60SP",
      "routable": true
    },
    {
      "serial": "12,34",
      "manufacturer": null,
      "model": null,
      "routable": false
    }
  ]
}
```
