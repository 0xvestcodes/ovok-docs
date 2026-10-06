---
title: A raw Signals alert's notes
sidebar_label: A raw Signals alert's notes
description: "A raw Signals alert's notes using Ovok’s Slim API."
---

# A raw Signals alert's notes


| Method | Path |
| --- | --- |
| `GET` | `/v1/slim/notifications/raw-alerts/:alertId/notes` |

[Authentication](/authentication) · [Access policies](/access-policies)

Lists the notes on a raw Signals alert. A note is a practitioner's comment on a notification, stored as a FHIR `Communication` whose `basedOn` points at the alert. The alert itself is never changed.

**Auth:** Bearer token. The caller must be a practitioner, an admin, a super admin, or hold the "System Owner" access policy. The access policy must grant `Patient:read` (admins and super admins skip this check).
**Scope:** The alert is read from Signals first, as `/v1/signals/raw-alerts/:alertId` reads it: 404 when it isn't in the caller's project or the caller can't read its resident.

## Behaviour

- Newest first. Deleted notes are not listed.
- Answers 503 `signals_unavailable` while Signals is down. Retry once Signals is back.

## Example

```bash
curl -X GET 'https://api.sandbox.ovok.com/v1/slim/notifications/raw-alerts/3f1c2b7e-8d4a-4c1e-9b2f-6a7d5e4c3b21/notes' \
  -H "Authorization: Bearer ${OVOK_TOKEN}"
```

## Successful response

`200` — The notes on this alert.

## Errors

| Status | Meaning |
| --- | --- |
| `401` | Bearer token is missing, invalid or expired. |
| `403` | You lack `Patient:read`. |
| `404` | The alert is not in your project, or you cannot read its resident. |
| `504` | The FHIR search for alert notes timed out. |
