---
title: "Change public resource token"
sidebar_label: "Change public resource token"
description: "Change public resource token"
---

# Change public resource token

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method patch">PATCH</span> <code className="endpoint-hero__path">{"/public/{resourceType}/{id}"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Change public resource token

If you have generated a public resource or would like to make your resource publicly available, you can change the token using the `PATCH /public/{resourceType}/{id}` endpoint.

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

> Note: You can only change the token if you are an admin of your project.



## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `resourceType` | path | `string` | **yes** |  |
| `id` | path | `string` | **yes** |  |



## Responses

| Code | Description |
| --- | --- |
| `200` | Success. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |
