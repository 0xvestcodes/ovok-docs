---
title: "List the email templates and their params"
sidebar_label: "List the email templates and their params"
description: "Every email template a project can map in its email ConceptMap: who receives it (`audience`), every param it receives with its type and whether it can be null, "
---

# List the email templates and their params

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/email/templates"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Every email template a project can map in its email ConceptMap: who receives it (`audience`), every param it receives with its type and whether it can be null, a full example, and how each provider references a param. A send whose params do not match its template is refused, so a template can rely on every param listed.




## Responses

| Code | Description |
| --- | --- |
| `200` | Every template, in the order of the TemplateNames enum. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `EmailTemplateListDto` (`application/json`)

- `templates`: `object[]` **(required)**
  - `name`: `string` **(required)** — The name a project maps to its template in its email ConceptMap.
  - `audience`: `string` **(required)** — Who receives it, and so whose app `baseUrl` is: the patient app or the practitioner dashboard.
  - `params`: `object[]` **(required)** — Every param, always sent; a nullable one is null when absent. A send that does not match is refused.
  - `example`: `object` **(required)** — A full set of params, as a send carries them.
  - `syntax`: `object` **(required)** — How each provider references a param, shown with the first one. Resend takes text and numbers only: a list param `x` reaches it as `xList`, one item per line, and a null as "".
