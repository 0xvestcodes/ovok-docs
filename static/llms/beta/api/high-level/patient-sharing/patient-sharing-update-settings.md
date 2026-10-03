---
title: "Enable or disable patient sharing"
sidebar_label: "Enable or disable patient sharing"
description: "Turning it on creates the read-only template AccessPolicy (or updates it). Turning it off stops new invites and redemptions; existing shares stay until revoked."
---

# Enable or disable patient sharing

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method put">PUT</span> <code className="endpoint-hero__path">{"/v1/patient-sharing/settings"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Turning it on creates the read-only template AccessPolicy (or updates it). Turning it off stops new invites and redemptions; existing shares stay until revoked. `practitionerSharingEnabled` does the same for the patient↔practitioner invites (/v1/invites), with the practitioner share's template; leave it out or null to keep it as it is. Off by default. Don't enable in projects whose practitioners use the carehub dashboard: carehub's route guard checks resource types only, so a practitioner with only shared patients could see project-wide data there. With it on, a signed-in patient can make a practitioner account (DEFAULT_PRACTITIONER_ACCESS_POLICY) for a new address, and a practitioner a patient account, each holding the share: that policy must give a new practitioner nothing a patient should not hand out. Map PATIENT_INVITE, PATIENT_ASSIGNMENT_REQUEST, PRACTITIONER_INVITED_BY_PATIENT and PRACTITIONER_PATIENT_SHARED in the email ConceptMap first: an invite whose email cannot go out is undone.



## Request body

**Content-Type:** `application/json`

- `enabled`: `boolean` **(required)**
- `practitionerSharingEnabled`: `boolean`


## Responses

| Code | Description |
| --- | --- |
| `200` | Success. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `PatientSharingSettingsDto` (`application/json`)

- `enabled`: `boolean` **(required)**
- `accessPolicyId`: `string` **(required)**
- `practitionerSharingEnabled`: `boolean` **(required)**

**Example**

```json
{
  "enabled": true,
  "accessPolicyId": "b7e1c2d3-4f5a-4b6c-8d7e-9f0a1b2c3d4e",
  "practitionerSharingEnabled": false
}
```
