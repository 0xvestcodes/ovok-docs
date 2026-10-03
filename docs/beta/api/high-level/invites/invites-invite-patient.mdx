---
title: "Invite a patient"
sidebar_label: "Invite a patient"
description: "A signed-in practitioner of the project invites a patient by email, given PATIENT_INVITATION_ENABLED. A new address becomes a patient account of the project, wi"
---

# Invite a patient

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method post">POST</span> <code className="endpoint-hero__path">{"/v1/invites/patient"}</code></div>
</div>

<ApiBase inline={false} />

</div>

A signed-in practitioner of the project invites a patient by email, given PATIENT_INVITATION_ENABLED. A new address becomes a patient account of the project, with its default patient access policy, whose record is shared with the inviter, and gets PATIENT_INVITE with a set-password link at the patient app. A patient of the project gets PATIENT_ASSIGNMENT_REQUEST: An existing account gets an accept link, `<app URL>/accept-invite?invite=<inviteId>&code=<code>`, valid for 7 days: the page posts both to POST /v1/invites/patient/accept. Anything else gets nothing. The answer is 202 `{ "status": "sent" }` whoever the address belongs to, a failed email included (it undoes the invite, and is logged): it does not say which case applied. A new address is shared at once, an existing account only once it accepts. At most 20 pending invites per practitioner (429). 409 `invitation_not_configured` without a default patient access policy, `app_url_not_configured` without a patient app URL, and `practitioner_without_access_policy` for an inviter with full access. Off unless a project admin turns on practitioner sharing (`practitionerSharingEnabled` on PUT /v1/patient-sharing/settings); 403 while it is off. Don't enable in projects whose practitioners use the carehub dashboard: carehub's route guard checks resource types only, so a practitioner with only shared patients could see project-wide data there. With it on, a signed-in patient can make a practitioner account (DEFAULT_PRACTITIONER_ACCESS_POLICY) for a new address, and a practitioner a patient account, each holding the share: that policy must give a new practitioner nothing a patient should not hand out. Map PATIENT_INVITE, PATIENT_ASSIGNMENT_REQUEST, PRACTITIONER_INVITED_BY_PATIENT and PRACTITIONER_PATIENT_SHARED in the email ConceptMap first: an invite whose email cannot go out is undone.



## Request body

**Content-Type:** `application/json`

- `email`: `string` **(required)**
- `firstName`: `string` **(required)**
- `lastName`: `string` **(required)**


## Responses

| Code | Description |
| --- | --- |
| `202` | Success. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `202` → `InviteSentDto` (`application/json`)

- `status`: `string` **(required)**

**Example**

```json
{
  "status": "sent"
}
```
