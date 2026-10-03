---
title: "Email service healthcheck"
sidebar_label: "Email service healthcheck"
description: "Verifies email service configuration and connectivity. Returns `skipped: true` when the email provider is not configured."
---

# Email service healthcheck

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/email"}</code></div>
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/_health/email"}</code></div>
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/healthcheck/email"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Verifies email service configuration and connectivity. Returns `skipped: true` when the email provider is not configured.




## Responses

| Code | Description |
| --- | --- |
| `200` | Email health status. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |
