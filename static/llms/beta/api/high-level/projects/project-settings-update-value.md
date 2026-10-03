---
title: "Update a project text setting"
sidebar_label: "Update a project text setting"
description: "Sets a single ProjectTextSettingKey on the current project's FHIR Project.setting[] array, or removes it when value is null (preserves all unrelated entries). A"
---

# Update a project text setting

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method put">PUT</span> <code className="endpoint-hero__path">{"/v1/project/settings/values/{key}"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Sets a single ProjectTextSettingKey on the current project's FHIR Project.setting[] array, or removes it when value is null (preserves all unrelated entries). App URLs are https URLs on any host (http only for localhost) or app deep links (scheme://…), without a query or fragment, stored without a trailing slash; access policies must be AccessPolicy/<id> of this project. An invalid value returns 422 INVALID_SETTING_VALUE, a web app URL on this API's own host 400 APP_URL_NOT_ALLOWED, an unknown :key 400 UNKNOWN_SETTING with the list of accepted keys, a concurrent change 409.

**App URLs.** `PATIENT_APP_URL` and `PRACTITIONER_APP_URL` are the app root that email links are built on:
`https://app.example.com` gives `https://app.example.com/setpassword/<id>/<secret>`.
- Resolution order, per audience: this setting → the parent project's → the legacy setting
(`CLINICIAN_DASHBOARD_URL`, or `PATIENT_SIGNUP_URL`) → the request Origin (self-service mails only) → env.
- For reset and invite links, only the origin of `PATIENT_SIGNUP_URL` is used: `https://app.example.com/register`
gives `https://app.example.com`, and a deep link `vitalwise://register` gives `vitalwise://`. Set `PATIENT_APP_URL`
if the patient app lives under a path.
- The continue-as-patient link (a business-address signup turned clinician invite) uses `PATIENT_SIGNUP_URL` in full
whenever it is set, ahead of `PATIENT_APP_URL`, and the patient app URL otherwise.
- An app URL is an https URL on any host (http only on localhost) or an app deep link, `scheme://[host][/path]`:
`vitalwise://` gives `vitalwise:///setpassword/<id>/<secret>`. A web URL on this API's own host is refused with
400 `APP_URL_NOT_ALLOWED`, and a stored one is ignored at send time.
- Every link uses an app URL only in its canonical form, with no trailing slash, the same check for a write and
for every mail: userinfo, a query, a fragment, an opaque `scheme:path` and script or local schemes
(`javascript:`, `data:`, `file:`…) are refused (422) or ignored.
- An invite with no app URL to link to (none resolves for its audience) answers 409 `app_url_not_configured`
and creates nothing.


## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `key` | path | `string` | **yes** |  |


## Request body

**Content-Type:** `application/json`

- `value`: `string` **(required)**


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
