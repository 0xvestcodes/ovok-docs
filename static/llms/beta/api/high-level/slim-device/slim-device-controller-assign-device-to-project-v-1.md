---
title: "Assign device to project"
sidebar_label: "Assign device to project"
description: "Moves a device to a different child project."
---

# Assign device to project

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method put">PUT</span> <code className="endpoint-hero__path">{"/v1/slim/device/assign/project"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Moves a device to a different child project.



## Request body

**Content-Type:** `application/json`

- `deviceId`: `string` **(required)**
- `projectId`: `string` **(required)**
- `locationId`: `string`


## Responses

| Code | Description |
| --- | --- |
| `200` | Device assigned to project. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |
