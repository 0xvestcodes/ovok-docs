---
title: "Create a sub tenant"
sidebar_label: "Create a sub tenant"
description: "You can create a sub tenant as admin, and the admin user will join the sub tenant as a practitioner."
---

# Create a sub tenant

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method post">POST</span> <code className="endpoint-hero__path">{"/sub-project"}</code></div>
  <div className="endpoint-hero__path-row"><span className="api-method post">POST</span> <code className="endpoint-hero__path">{"/v1/sub-project"}</code></div>
  <div className="endpoint-hero__path-row"><span className="api-method post">POST</span> <code className="endpoint-hero__path">{"/internal/sub-project"}</code></div>
  <div className="endpoint-hero__path-row"><span className="api-method post">POST</span> <code className="endpoint-hero__path">{"/v1/internal/sub-project"}</code></div>
</div>

<ApiBase inline={false} />

</div>

You can create a sub tenant as admin, and the admin user will join the sub tenant as a practitioner.



## Request body

**Content-Type:** `application/json`

- `name`: `string` **(required)**
- `extension`: `—`
- `parentProjectId`: `string`


## Responses

| Code | Description |
| --- | --- |
| `200` | The sub tenant was created successfully. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |
