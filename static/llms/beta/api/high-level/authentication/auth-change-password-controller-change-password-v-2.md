---
title: "Change user password"
sidebar_label: "Change user password"
description: "This API is used to change the password of a user."
---

# Change user password

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method patch">PATCH</span> <code className="endpoint-hero__path">{"/v2/auth/change-password"}</code></div>
</div>

<ApiBase inline={false} />

</div>

This API is used to change the password of a user.
The user needs to be authenticated to use this API.
The user needs to provide the old password and the new password.
The old password needs to be valid.
The new password needs doesn't have to be different from the old password.




## Request body

**Content-Type:** `application/json`

- `oldPassword`: `string` **(required)**
- `newPassword`: `string` **(required)**


## Responses

| Code | Description |
| --- | --- |
| `200` | User password change confirmation. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |
