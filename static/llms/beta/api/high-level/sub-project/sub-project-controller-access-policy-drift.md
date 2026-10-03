---
title: "AccessPolicy drift in your child projects"
sidebar_label: "AccessPolicy drift in your child projects"
description: "Compares each direct child project's AccessPolicies with the caller's own, by name, on compartment, resource and ipAccessRule. `missing`: the child has no copy."
---

# AccessPolicy drift in your child projects

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/sub-project/access-policy/drift"}</code></div>
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/sub-project/access-policy/drift"}</code></div>
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/internal/sub-project/access-policy/drift"}</code></div>
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/internal/sub-project/access-policy/drift"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Compares each direct child project's AccessPolicies with the caller's own, by name, on compartment, resource and ipAccessRule. `missing`: the child has no copy. `changed`: the child's copy differs. `orphan`: the child holds a policy the caller's project does not. Nothing is written.




## Responses

| Code | Description |
| --- | --- |
| `200` | Success. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |
