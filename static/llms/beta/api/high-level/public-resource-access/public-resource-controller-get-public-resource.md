---
title: "Get a public resource"
sidebar_label: "Get a public resource"
description: "Public resource access"
---

# Get a public resource

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/public/{token}"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Public resource access

If you have generated a public resource, the FHIR resource will contain a token in the `meta.extension` field.
You can use this token to access any resource using the `GET /public/{token}` endpoint.

```json
{
  "meta": {
    "extension": [
      {
        "url": "https://api.ovok.com/fhir/StructureDefinition/public-resource-token",
        "valueString": "ey...."
      }
    ]
  }
}
```



## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `token` | path | `string` | **yes** |  |



## Responses

| Code | Description |
| --- | --- |
| `200` | Success. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |
