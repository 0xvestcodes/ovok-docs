---
title: List notes on a Signals raw alert
sidebar_label: List raw-alert notes
description: "List notes attached to one Signals raw alert."
---

# List notes on a Signals raw alert

| Method | Path |
| --- | --- |
| `GET` | `/v1/signals/raw-alerts/:alertId/notes` |

[Shared authentication, project scope, and response conventions](/signals/connected-ovok#before-you-call-the-routes).

An alert note is a practitioner comment stored as a FHIR `Communication`. It does not edit the alert and is not sent to Signals. Ovok also makes these notes available through `/v1/slim/notifications`.

The note response has this shape:

| Field | Meaning |
| --- | --- |
| `id` | Note resource id. |
| `target.kind`, `target.id` | The target is `medical` plus an episode id, or `alert` plus a raw-alert id. |
| `patientId` | Ovok Patient id, or `null` when unavailable. |
| `text` | Note text. |
| `author.practitionerId`, `author.name` | Author identity and display name; either may be `null`. |
| `createdAt`, `updatedAt` | Timestamps; either may be `null`. |

Lists notes on one raw alert, newest first. This route works whether or not episode alerts are enabled.

| Requirement or result | Details |
| --- | --- |
| Access policy | `signals_alerts:read` and read access to the alert's Patient |
| Success | `200` with `total` and `resources` |
| `404` | Alert is missing, outside the project, or its Patient is not readable. |

```bash
curl --request GET \
  --url 'https://api.sandbox.ovok.com/v1/signals/raw-alerts/7c2e9a4b-1f3d-4b8e-a6c5-2d9f0e1b3a7c/notes' \
  --header "Authorization: Bearer ${OVOK_TOKEN}"
```
