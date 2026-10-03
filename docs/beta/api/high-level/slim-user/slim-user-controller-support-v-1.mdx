---
title: "Send support message"
sidebar_label: "Send support message"
description: "# Send Support Message"
---

# Send support message

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method post">POST</span> <code className="endpoint-hero__path">{"/v1/slim/user/support"}</code></div>
</div>

<ApiBase inline={false} />

</div>

# Send Support Message

Sends a customer-support email on behalf of the logged-in practitioner. The email is rendered from the `CUSTOMER_SUPPORT_EMAIL` template and delivered to the address configured in the `SUPPORT_EMAIL` environment variable.

**Auth:** Bearer token. Requires `Patient:read`, `Patient:search`, `Device:read`, `Device:search`, `Observation:read`, `Observation:search` access via the role-based access guard.

**Request Body:**
- `message` (string, required) -- the support message text.
- `version` (string, required) -- application version the user is running.
- `environment` (string, required) -- environment identifier (e.g. `production`, `staging`).

**Side Effects:**
- An email is sent to the configured support address. The email body includes the message text plus contextual metadata automatically extracted from the request: `username`, `email`, `project name`, `role` (profile resource type), `access policy display name`, `tenant code`, `version`, and `environment`.
- No FHIR resources are created or modified.

**Notes:**
- Returns 400 if the `SUPPORT_EMAIL` environment variable is not set or if the request has no project context.
- Returns 500 if the email service fails to deliver the message.
- The caller does not need to supply their own identity fields; they are read from the authentication context.




## Request body

**Content-Type:** `application/json`

- `message`: `string` **(required)**
- `version`: `string` **(required)**
- `environment`: `string` **(required)**


## Responses

| Code | Description |
| --- | --- |
| `200` | Support message sent successfully. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |
