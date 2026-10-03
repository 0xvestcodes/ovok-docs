---
title: "Get all user consents"
sidebar_label: "Get all user consents"
description: "Returns the status of every user consent for the logged-in practitioner in one response. termsAndConditionsConsent reads false once the consent has been revoked"
---

# Get all user consents

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/slim/user/consents"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Returns the status of every user consent for the logged-in practitioner in one response. termsAndConditionsConsent reads false once the consent has been revoked after a terms update.




## Responses

| Code | Description |
| --- | --- |
| `200` | Consent statuses retrieved successfully. |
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
