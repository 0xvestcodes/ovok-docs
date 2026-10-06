---
title: An out-of-bed notification's notes
sidebar_label: An out-of-bed notification's notes
description: "An out-of-bed notification's notes using Ovok’s Slim API."
---

# An out-of-bed notification's notes


| Method | Path |
| --- | --- |
| `GET` | `/v1/slim/notifications/oob/:id/notes` |

[Authentication](/authentication) · [Access policies](/access-policies)

Lists the notes on an out-of-bed notification. A note is a practitioner's comment on a notification, stored as a FHIR `Communication` whose `basedOn` points at the alert. The alert itself is never changed.

**Auth:** Bearer token. The caller must be a practitioner, an admin, a super admin, or hold the "System Owner" access policy. The access policy must grant `CommunicationRequest:read` and `CommunicationRequest:search` (admins and super admins skip this check).
**Scope:** The caller's project (from the token). An alert or note from another project, of another kind, or that does not exist answers the same 404.

## Behaviour

- `id` is the notification row's `commId`.
- Newest first. Deleted notes are not listed.
- Read-only.

## Example

```bash
curl -X GET 'https://api.sandbox.ovok.com/v1/slim/notifications/oob/3f1c2b7e-8d4a-4c1e-9b2f-6a7d5e4c3b21/notes' \
  -H "Authorization: Bearer ${OVOK_TOKEN}"
```

## Successful response

`200` — The notes on this notification.

## Errors

| Status | Meaning |
| --- | --- |
| `401` | Bearer token is missing, invalid or expired. |
| `403` | You lack `CommunicationRequest:read` or `CommunicationRequest:search`. |
| `404` | The notification or note does not exist, or belongs to another project or another kind. |
| `504` | The FHIR search for notification notes timed out. |
