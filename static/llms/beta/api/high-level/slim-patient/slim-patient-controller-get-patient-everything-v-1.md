---
title: "Get patient $everything"
sidebar_label: "Get patient $everything"
description: "Returns a FHIR Bundle containing all resources related to the patient (Patient/$everything)."
---

# Get patient $everything

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/slim/patient/{id}/$everything"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Returns a FHIR Bundle containing all resources related to the patient (Patient/$everything).


## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | `string` | **yes** |  |



## Responses

| Code | Description |
| --- | --- |
| `200` | Patient $everything bundle retrieved successfully. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |
