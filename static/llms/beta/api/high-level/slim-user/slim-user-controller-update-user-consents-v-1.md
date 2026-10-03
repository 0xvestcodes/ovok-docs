---
title: "Update user consents"
sidebar_label: "Update user consents"
description: "Updates one or more user consents for the logged-in practitioner. Only the fields present in the body are updated; the response always carries the resulting sta"
---

# Update user consents

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method post">POST</span> <code className="endpoint-hero__path">{"/v1/slim/user/consents"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Updates one or more user consents for the logged-in practitioner. Only the fields present in the body are updated; the response always carries the resulting state of every consent.



## Request body

**Content-Type:** `application/json`

- `medicalSettingsNotificationsConsent`: `boolean`
- `termsAndConditionsConsent`: `boolean`


## Responses

| Code | Description |
| --- | --- |
| `200` | Consent statuses updated successfully. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `UserConsentsResponseDto` (`application/json`)

- `medicalSettingsNotificationsConsent`: `boolean` **(required)**
- `termsAndConditionsConsent`: `boolean` **(required)**

**Example**

```json
{
  "medicalSettingsNotificationsConsent": true,
  "termsAndConditionsConsent": true
}
```
