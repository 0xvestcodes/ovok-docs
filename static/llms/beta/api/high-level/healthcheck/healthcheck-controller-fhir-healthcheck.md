---
title: "Medplum FHIR server healthcheck"
sidebar_label: "Medplum FHIR server healthcheck"
description: "Checks connectivity to the Medplum FHIR server and returns its health status."
---

# Medplum FHIR server healthcheck

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/medplum"}</code></div>
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/_health/medplum"}</code></div>
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/healthcheck/medplum"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Checks connectivity to the Medplum FHIR server and returns its health status.




## Responses

| Code | Description |
| --- | --- |
| `200` | Medplum health status. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |
