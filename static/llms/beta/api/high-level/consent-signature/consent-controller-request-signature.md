---
title: "Request consent signature"
sidebar_label: "Request consent signature"
description: "Generates a PDF from the FHIR Consent resource specified by `consentId`, uploads it to Documenso for e-signature, and returns the document metadata including th"
---

# Request consent signature

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method post">POST</span> <code className="endpoint-hero__path">{"/consent/signature/{consentId}"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Generates a PDF from the FHIR Consent resource specified by `consentId`, uploads it to Documenso for e-signature, and returns the document metadata including the signer email.


## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `consentId` | path | `string` | **yes** |  |



## Responses

| Code | Description |
| --- | --- |
| `200` | Signature request created successfully. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |
