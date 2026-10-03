---
title: "Accept a practitioner's invite"
sidebar_label: "Accept a practitioner's invite"
description: "The signed-in patient accepts the invite in their PATIENT_ASSIGNMENT_REQUEST email: the `invite` and `code` of its link. Their whole record is shared with the i"
---

# Accept a practitioner's invite

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method post">POST</span> <code className="endpoint-hero__path">{"/v1/invites/patient/accept"}</code></div>
</div>

<ApiBase inline={false} />

</div>

The signed-in patient accepts the invite in their PATIENT_ASSIGNMENT_REQUEST email: the `invite` and `code` of its link. Their whole record is shared with the inviting practitioner from then on, until they end it (DELETE /v1/patient-sharing/shares/:consentId). Single use; only the patient it names can accept it. Off unless a project admin turns on practitioner sharing (`practitionerSharingEnabled` on PUT /v1/patient-sharing/settings); 403 while it is off. Don't enable in projects whose practitioners use the carehub dashboard: carehub's route guard checks resource types only, so a practitioner with only shared patients could see project-wide data there. With it on, a signed-in patient can make a practitioner account (DEFAULT_PRACTITIONER_ACCESS_POLICY) for a new address, and a practitioner a patient account, each holding the share: that policy must give a new practitioner nothing a patient should not hand out. Map PATIENT_INVITE, PATIENT_ASSIGNMENT_REQUEST, PRACTITIONER_INVITED_BY_PATIENT and PRACTITIONER_PATIENT_SHARED in the email ConceptMap first: an invite whose email cannot go out is undone.



## Request body

**Content-Type:** `application/json`

- `inviteId`: `string` **(required)**
- `code`: `string` **(required)**


## Responses

| Code | Description |
| --- | --- |
| `200` | Success. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `PatientSharingPractitionerShareDto` (`application/json`)

- `consentId`: `string` **(required)**
- `sharer`: `object` **(required)**
  - `patientId`: `string` **(required)**
  - `name`: `string` **(required)**
- `practitioner`: `object` **(required)**
  - `practitionerId`: `string` **(required)**
  - `name`: `string` **(required)**
- `startedAt`: `string` **(required)**
- `endsAt`: `string` **(required)**

**Example**

```json
{
  "consentId": "6f1c9c2e-3b1e-4b8f-9d7a-2c4e5f6a7b8c",
  "sharer": {
    "patientId": "d9b8a7c6-5e4f-4a3b-8c2d-1e0f9a8b7c6d",
    "name": "Jane Doe"
  },
  "practitioner": {
    "practitionerId": "c4d5e6f7-a8b9-4c0d-8e1f-2a3b4c5d6e7f",
    "name": "Dr. Alex Smith"
  },
  "startedAt": {},
  "endsAt": null
}
```
