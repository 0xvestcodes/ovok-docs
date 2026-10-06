---
title: PRACTITIONER_INVITATION_ENABLED
sidebar_label: PRACTITIONER_INVITATION_ENABLED
sidebar_position: 4
description: Allow or stop practitioner invitations, which routes it covers, and which access policy an invited practitioner gets.
---

# PRACTITIONER_INVITATION_ENABLED

Controls whether project admins can invite practitioners by email. Practitioners are invited to join your project; they set a password from the emailed link.

| | |
| --- | --- |
| Type | Boolean setting |
| Change with | `PUT /v1/project/settings/PRACTITIONER_INVITATION_ENABLED` |
| Who can change it | Project admin |
| When unset | Practitioner invitations are **on**, although `GET /v1/project/settings` reports `false` |
| Set on new projects | `true` for child projects created with `POST /v1/slim/project/child`; not set by any other project-creation route |
| Needs | A [practitioner app URL](/settings-and-features/settings/practitioner-app-url); for some routes a [default practitioner AccessPolicy](/settings-and-features/settings/default-practitioner-access-policy) |
| Inherited | The switch is not. The app URL can fall back to the parent project. |

## Turn practitioner invitations off

```bash
curl --request PUT \
  --url 'https://api.sandbox.ovok.com/v1/project/settings/PRACTITIONER_INVITATION_ENABLED' \
  --header "Authorization: Bearer ${OVOK_TOKEN}" \
  --header 'Content-Type: application/json' \
  --data '{"enabled":false}'
```

## Routes it covers

Three routes add a practitioner to a project, and a fourth lets a patient share their record with one. They behave differently, so choose deliberately; the [Invitations](/invitations) section explains when to use each.

| Route | Caller | Access policy of the invited practitioner | Link base |
| --- | --- | --- | --- |
| [`POST /v1/projects/me/members`](/invitations/team-members) | Project admin | The default practitioner AccessPolicy, plus any `access` entries you send. Without `access`, none is named. | `PRACTITIONER_APP_URL`, then parent, then older fallbacks, then the request `Origin` (if it is on the allowed-origins list), then the deployment default |
| `POST /auth/invite` with `type` `Practitioner` | Project admin | **None.** The default practitioner AccessPolicy is not applied, so no policy limits the member. | `PRACTITIONER_APP_URL` chain |
| `POST /v1/slim/invite/practitioner` | A practitioner with permission to create practitioners | The `accessPolicyId` in the body | The request's `Origin`, else the deployment default. **`PRACTITIONER_APP_URL` is not read.** |
| [`POST /v1/invites/practitioner`](/invitations/share-with-practitioner) and `/accept` | A patient makes the offer; a practitioner accepts | The default practitioner AccessPolicy for a new account, plus the patient's record as a share. This is not a colleague invitation. | `PRACTITIONER_APP_URL` chain; the request `Origin` is never used |

For access-controlled invitations, prefer `POST /v1/projects/me/members` with `access` entries.

## What callers see when it is off

| Route | Status | Message |
| --- | --- | --- |
| `POST /auth/invite` | `403` | `Invitation is not enabled for this project.` |
| `POST /v1/slim/invite/practitioner` | `403` | `Invitation is not enabled for this project.` |
| `POST /v1/projects/me/members` | `403` | `Practitioner invitations are disabled for this project.` |
| `POST /v1/invites/practitioner` | `403` | `Invitation is not enabled for this project.` |

## Other responses you will meet

| Condition | Status | Response |
| --- | --- | --- |
| `POST /auth/invite` from a non-admin | `400` | `Only admins can invite practitioners!` |
| `POST /auth/invite` with a `projectId` other than the token's | `400` | `As a member of your project, you cannot invite members to other projects!` |
| `/v1/projects/me/members` for an existing member | `409` | `A member with this email already exists on this project.` |
| `/v1/projects/me/members` with `access` entries and no default practitioner AccessPolicy | `409` | `error` `invitation_not_configured` |
| No practitioner app URL resolves | `409` | `code` `app_url_not_configured`. Nothing is created. |

## Gotchas

- **`POST /auth/invite` creates a practitioner with no AccessPolicy.** It does not read `DEFAULT_PRACTITIONER_ACCESS_POLICY`. Use `POST /v1/projects/me/members` when the invited practitioner must be limited.
- **`POST /v1/slim/invite/practitioner` ignores `PRACTITIONER_APP_URL`.** The link points at whatever app made the request. A call made from a server, with no `Origin`, falls back to the deployment default rather than your configured app.
- **Someone who can already sign in gets access, not an email.** `POST /v1/projects/me/members` adds a membership for an existing account and sends no invitation; the response flags it with `existingAccount`.
- **`GET` shows `false` for a project that has never set it, but invitations work.** Set the key to the value you intend.
- **The refusal wording differs by route.** Match on the status code, not the text.
- **Error identifiers are not in one field.** `app_url_not_configured` is in `code`; `invitation_not_configured` is in `error`.

- **Every invitation sends an email from a template you map.** `INVITE_TO_PROJECT` for a team member, and `PRACTITIONER_INVITED_BY_PATIENT` and `PRACTITIONER_PATIENT_SHARED` for a patient's share. Without a mapping, or with a provider that is not `ready`, the invitation is undone. See [Email templates](/email-templates).

## Related

- [Email templates](/email-templates), for the messages an invitation sends
- [Invitations](/invitations), the routes this switch gates
- [PRACTITIONER_APP_URL](/settings-and-features/settings/practitioner-app-url)
- [DEFAULT_PRACTITIONER_ACCESS_POLICY](/settings-and-features/settings/default-practitioner-access-policy)
- [PATIENT_INVITATION_ENABLED](/settings-and-features/settings/patient-invitation-enabled)
