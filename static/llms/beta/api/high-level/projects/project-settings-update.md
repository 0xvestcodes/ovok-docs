---
title: "Update a project setting"
sidebar_label: "Update a project setting"
description: "Upserts a single ProjectSettingKey on the current project's FHIR Project.setting[] array (preserves all unrelated entries). Uses optimistic concurrency via meta"
---

# Update a project setting

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method put">PUT</span> <code className="endpoint-hero__path">{"/v1/project/settings/{key}"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Upserts a single ProjectSettingKey on the current project's FHIR Project.setting[] array (preserves all unrelated entries). Uses optimistic concurrency via meta.versionId — returns 409 on conflict. An unknown :key returns 400 UNKNOWN_SETTING with the list of accepted keys.


## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `key` | path | `string` | **yes** |  |


## Request body

**Content-Type:** `application/json`

- `enabled`: `boolean` **(required)**


## Responses

| Code | Description |
| --- | --- |
| `200` | The full settings envelope after the write. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `ProjectSettingsResponseDto` (`application/json`)

- `projectId`: `string` **(required)**
- `settings`: `object` **(required)**
  - `CONTENT_ENABLED`: `boolean` **(required)**
  - `MAILING_ENABLED`: `boolean` **(required)**
  - `PATIENT_INVITATION_ENABLED`: `boolean` **(required)**
  - `PATIENT_REGISTRATION_ENABLED`: `boolean` **(required)**
  - `PATIENT_LOGIN_ENABLED`: `boolean` **(required)**
  - `PRACTITIONER_INVITATION_ENABLED`: `boolean` **(required)**
  - `PRACTITIONER_REGISTRATION_ENABLED`: `boolean` **(required)**
  - `PRACTITIONER_LOGIN_ENABLED`: `boolean` **(required)**
  - `CLINICIAN_INVITE_ON_BUSINESS_EMAIL`: `boolean` **(required)**
- `values`: `object` **(required)**
  - `PATIENT_APP_URL`: `string` **(required)**
  - `PRACTITIONER_APP_URL`: `string` **(required)**
  - `PATIENT_SIGNUP_URL`: `string` **(required)**
  - `CLINICIAN_DASHBOARD_URL`: `string` **(required)**
  - `DEFAULT_PRACTITIONER_ACCESS_POLICY`: `string` **(required)**
  - `CLINICIAN_INVITE_ACCESS_POLICY`: `string` **(required)**

**Example**

```json
{
  "projectId": "project-abc",
  "settings": {
    "CONTENT_ENABLED": false,
    "MAILING_ENABLED": false,
    "PATIENT_INVITATION_ENABLED": false,
    "PATIENT_REGISTRATION_ENABLED": false,
    "PATIENT_LOGIN_ENABLED": false,
    "PRACTITIONER_INVITATION_ENABLED": true,
    "PRACTITIONER_REGISTRATION_ENABLED": false,
    "PRACTITIONER_LOGIN_ENABLED": true
  },
  "values": {
    "PATIENT_APP_URL": "https://app.example.com",
    "PRACTITIONER_APP_URL": "https://dashboard.example.com",
    "PATIENT_SIGNUP_URL": null,
    "CLINICIAN_DASHBOARD_URL": null,
    "DEFAULT_PRACTITIONER_ACCESS_POLICY": "AccessPolicy/practitioner-policy-id",
    "CLINICIAN_INVITE_ACCESS_POLICY": null
  }
}
```
