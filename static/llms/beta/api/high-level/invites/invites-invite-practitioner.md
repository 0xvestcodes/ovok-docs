---
title: "Invite a practitioner to my record"
sidebar_label: "Invite a practitioner to my record"
description: "The signed-in patient shares their whole record with a practitioner, by email, given PRACTITIONER_INVITATION_ENABLED. A new address becomes a practitioner accou"
---

# Invite a practitioner to my record

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method post">POST</span> <code className="endpoint-hero__path">{"/v1/invites/practitioner"}</code></div>
</div>

<ApiBase inline={false} />

</div>

The signed-in patient shares their whole record with a practitioner, by email, given PRACTITIONER_INVITATION_ENABLED. A new address becomes a practitioner account of the project, with its default practitioner access policy and the share, and gets PRACTITIONER_INVITED_BY_PATIENT with a set-password link at the practitioner app. A practitioner of the project gets PRACTITIONER_PATIENT_SHARED: An existing account gets an accept link, `<app URL>/accept-invite?invite=<inviteId>&code=<code>`, valid for 7 days: the page posts both to POST /v1/invites/practitioner/accept. Anything else gets nothing. The answer is 202 `{ "status": "sent" }` whoever the address belongs to, a failed email included (it undoes the invite, and is logged): it does not say which case applied. A new address is shared at once, an existing account only once it accepts. At most 20 pending offers per patient (429). 409 `invitation_not_configured` without a default practitioner access policy, `app_url_not_configured` without a practitioner app URL. Off unless a project admin turns on practitioner sharing (`practitionerSharingEnabled` on PUT /v1/patient-sharing/settings); 403 while it is off. Don't enable in projects whose practitioners use the carehub dashboard: carehub's route guard checks resource types only, so a practitioner with only shared patients could see project-wide data there. With it on, a signed-in patient can make a practitioner account (DEFAULT_PRACTITIONER_ACCESS_POLICY) for a new address, and a practitioner a patient account, each holding the share: that policy must give a new practitioner nothing a patient should not hand out. Map PATIENT_INVITE, PATIENT_ASSIGNMENT_REQUEST, PRACTITIONER_INVITED_BY_PATIENT and PRACTITIONER_PATIENT_SHARED in the email ConceptMap first: an invite whose email cannot go out is undone.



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
