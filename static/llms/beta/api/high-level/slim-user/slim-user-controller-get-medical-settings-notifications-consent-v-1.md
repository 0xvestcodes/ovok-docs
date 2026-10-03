---
title: "Get medical settings notifications consent"
sidebar_label: "Get medical settings notifications consent"
description: "Deprecated: use GET /v1/me/consent/medical. Returns the current medical settings notifications consent status for the logged-in practitioner."
---

# Get medical settings notifications consent

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/slim/user/medical-settings-notifications-consent"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Deprecated: use GET /v1/me/consent/medical. Returns the current medical settings notifications consent status for the logged-in practitioner.

:::warning Deprecated
This endpoint is deprecated. Migrate before the next major release.
:::




## Responses

| Code | Description |
| --- | --- |
| `200` | Medical settings notifications consent status retrieved successfully. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `MedicalSettingsNotificationsConsentStatusDto` (`application/json`)

- `medicalSettingsNotificationsConsent`: `boolean` **(required)**

**Example**

```json
{
  "medicalSettingsNotificationsConsent": true
}
```
