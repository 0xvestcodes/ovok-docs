---
title: Add a note to a Signals raw alert
sidebar_label: Add a raw-alert note
description: "Add a practitioner note to one Signals raw alert."
---

# Add a note to a Signals raw alert

| Method | Path |
| --- | --- |
| `POST` | `/v1/signals/raw-alerts/:alertId/notes` |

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

Adds a practitioner note to one raw alert. The body and text limits match the episode-note route. If the alert belongs to an episode, Ovok also includes the note in that episode's note list and count. The episode association is decided when the note is created.

| Requirement or result | Details |
| --- | --- |
| Access policy | `signals_alerts:update` |
| Patient access | Read access to the alert's Patient; Patient update is not required for this note operation. |
| Body | `{ "text": "..." }`; trimmed text must contain 1–2,000 characters. |
| Success | `201` with the saved note. |
| `403` | Missing capability or caller is not a practitioner. |
| `404` | Alert is missing, outside the project, or its Patient is not readable. |
| `422` | `text` is empty or exceeds 2,000 characters. |

```bash
curl --request POST \
  --url 'https://api.sandbox.ovok.com/v1/signals/raw-alerts/7c2e9a4b-1f3d-4b8e-a6c5-2d9f0e1b3a7c/notes' \
  --header "Authorization: Bearer ${OVOK_TOKEN}" \
  --header 'Content-Type: application/json' \
  --data '{ "text": "Sensor was repositioned." }'
```
