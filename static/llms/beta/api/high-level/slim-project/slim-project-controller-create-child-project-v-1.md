---
title: "Create a child project"
sidebar_label: "Create a child project"
description: "You can create a child project as admin, and the admin user will join the child project as a practitioner. The parent project MUST already hold at least one Acc"
---

# Create a child project

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method post">POST</span> <code className="endpoint-hero__path">{"/v1/slim/project/child"}</code></div>
</div>

<ApiBase inline={false} />

</div>

You can create a child project as admin, and the admin user will join the child project as a practitioner. The parent project MUST already hold at least one AccessPolicy, because the child is provisioned by cloning the parent's policy set; a parent with none answers 424 and creates nothing (roadmap issue #974).



## Request body

**Content-Type:** `application/json`

- `id`: `string`
- `name`: `string` **(required)**
- `contact`: `array`
- `address`: `array`
- `extension`: `—`
- `settings`: `object`


## Responses

| Code | Description |
| --- | --- |
| `200` | The child project was created successfully. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `424` | The parent project has no AccessPolicy to clone into the child, so the child cannot be provisioned. Nothing was created — this is safe to retry once the parent has a policy. |
| `500` | The server encountered an unexpected condition. Please try again later. |
