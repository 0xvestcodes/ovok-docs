---
title: "Fetch data of existing accounts"
sidebar_label: "Fetch data of existing accounts"
description: "Get all user accounts within a project"
---

# Fetch data of existing accounts

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/accounts"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Get all user accounts within a project

The response is an array of JSON objects with user enmail and name.





## Responses

| Code | Description |
| --- | --- |
| `200` | Data of existing accounts. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `ResponseBodyAccountsDataDto` (`application/json`)

Array of `object`:

- `email`: `string` **(required)** — User email.
- `name`: `string` **(required)** — User name.

**Example**

```json
[
  {
    "email": "max.mustermann@example.com",
    "name": "Max Mustermann"
  }
]
```
