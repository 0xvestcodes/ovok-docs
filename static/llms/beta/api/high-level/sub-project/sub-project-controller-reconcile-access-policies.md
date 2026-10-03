---
title: "Repair AccessPolicy drift in your child projects"
sidebar_label: "Repair AccessPolicy drift in your child projects"
description: "Creates each `missing` copy and overwrites each `changed` one from the caller's policy, then answers what it found, as GET access-policy/drift would have. An `o"
---

# Repair AccessPolicy drift in your child projects

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method post">POST</span> <code className="endpoint-hero__path">{"/sub-project/access-policy/reconcile"}</code></div>
  <div className="endpoint-hero__path-row"><span className="api-method post">POST</span> <code className="endpoint-hero__path">{"/v1/sub-project/access-policy/reconcile"}</code></div>
  <div className="endpoint-hero__path-row"><span className="api-method post">POST</span> <code className="endpoint-hero__path">{"/internal/sub-project/access-policy/reconcile"}</code></div>
  <div className="endpoint-hero__path-row"><span className="api-method post">POST</span> <code className="endpoint-hero__path">{"/v1/internal/sub-project/access-policy/reconcile"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Creates each `missing` copy and overwrites each `changed` one from the caller's policy, then answers what it found, as GET access-policy/drift would have. An `orphan` is listed and never deleted: a child's own policies, such as its patient-sharing template, are orphans by this comparison. Idempotent.




## Responses

| Code | Description |
| --- | --- |
| `200` | Success. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |
