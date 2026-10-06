---
title: A medical notification's notes
sidebar_label: A medical notification's notes
description: "A medical notification's notes using Ovok’s Slim API."
---

# A medical notification's notes


| Method | Path |
| --- | --- |
| `GET` | `/v1/slim/notifications/medical/:episodeId/notes` |

[Authentication](/authentication) · [Access policies](/access-policies)

Lists the notes on a medical notification. A note is a practitioner's comment on a notification, stored as a FHIR `Communication` whose `basedOn` points at the alert. The alert itself is never changed.

**Auth:** Bearer token. The caller must be a practitioner, an admin, a super admin, or hold the "System Owner" access policy. The access policy must grant `Patient:read`, `Device:read` and `Location:read` (admins and super admins skip this check).
**Scope:** The caller's project (from the token). An alert or note from another project, of another kind, or that does not exist answers the same 404.

## Behaviour

- `episodeId` is the feed row's `episode.id`.
- Newest first. Deleted notes are not listed.
- The episode is read from Signals first, as the detail and the acknowledgement read it, so this answers 503 `signals_unavailable` while Signals is down.

## Example

```bash
curl -X GET 'https://api.sandbox.ovok.com/v1/slim/notifications/medical/3f1c2b7e-8d4a-4c1e-9b2f-6a7d5e4c3b21/notes' \
  -H "Authorization: Bearer ${OVOK_TOKEN}"
```

## Successful response

`200` — The notes on this notification.

## Errors

| Status | Meaning |
| --- | --- |
| `401` | Bearer token is missing, invalid or expired. |
| `403` | You lack `Patient:read`, `Device:read` or `Location:read`. |
| `404` | The notification or note does not exist, or belongs to another project or another kind. |
| `504` | The FHIR search for notification notes timed out. |
