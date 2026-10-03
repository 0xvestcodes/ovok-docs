---
title: "Accept or withdraw the terms"
sidebar_label: "Accept or withdraw the terms"
description: "Accepting records a legal consent on the currently published terms; withdrawing revokes it (\"withdrawn\"). Answers the resulting legal consent."
---

# Accept or withdraw the terms

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method post">POST</span> <code className="endpoint-hero__path">{"/v1/me/consent/legal"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Accepting records a legal consent on the currently published terms; withdrawing revokes it ("withdrawn"). Answers the resulting legal consent.



## Request body

**Content-Type:** `application/json`

- `termsAndConditionsConsent`: `boolean` **(required)**


## Responses

| Code | Description |
| --- | --- |
| `200` | Legal consent updated successfully. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `LegalConsentResponseDto` (`application/json`)

- `legal`: `object` **(required)**
  - `consentId`: `string` **(required)**
  - `status`: `string` **(required)**
  - `termsUrl`: `string` **(required)**
  - `termsUpdatedAt`: `string` **(required)**
  - `acceptedAt`: `string` **(required)**
  - `revokedAt`: `string` **(required)**
  - `revokedReason`: `string` **(required)**

**Example**

```json
{
  "legal": {
    "consentId": "0199a1b2-c3d4-7e5f-8a9b-0c1d2e3f4a5b",
    "status": "revoked",
    "termsUrl": "https://app.example.com/legal/terms-and-conditions",
    "termsUpdatedAt": {},
    "acceptedAt": {},
    "revokedAt": {},
    "revokedReason": "tos-updated"
  }
}
```
