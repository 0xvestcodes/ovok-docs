---
title: "Give or withdraw the medical consent"
sidebar_label: "Give or withdraw the medical consent"
description: "Grants or withdraws the medical settings notifications consent; other consents are not touched. Answers the resulting medical consent."
---

# Give or withdraw the medical consent

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method post">POST</span> <code className="endpoint-hero__path">{"/v1/me/consent/medical"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Grants or withdraws the medical settings notifications consent; other consents are not touched. Answers the resulting medical consent.



## Request body

**Content-Type:** `application/json`

- `medicalSettingsNotificationsConsent`: `boolean` **(required)**


## Responses

| Code | Description |
| --- | --- |
| `200` | Medical consent updated successfully. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `MedicalConsentResponseDto` (`application/json`)

- `medical`: `object` **(required)**
  - `consentId`: `string` **(required)**
  - `acceptedAt`: `string` **(required)**

**Example**

```json
{
  "medical": {
    "consentId": "0199a1b2-c3d4-7e5f-8a9b-0c1d2e3f4a5b",
    "acceptedAt": {}
  }
}
```
