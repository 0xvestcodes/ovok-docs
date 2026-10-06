---
title: Read a Signals raw alert
sidebar_label: Read a raw alert
description: "Read one individual Signals alert."
---

# Read a Signals raw alert

| Method | Path |
| --- | --- |
| `GET` | `/v1/signals/raw-alerts/:alertId` |

[Shared authentication, project scope, and response conventions](/signals/connected-ovok#before-you-call-the-routes).

Reads one individual alert. `:alertId` is the Signals alert id. The route returns the same fields as one item from the raw-alert list. It works when episode alerts are disabled. Every missing, cross-project, or unreadable record returns the same `404`.

| Requirement or result | Details |
| --- | --- |
| Access policy | `signals_alerts:read` and Patient `read` |
| Success | `200` with one raw alert and its note count |
| `404` | Alert is missing, outside the project, or tied to an unreadable Patient. |

```bash
curl --request GET \
  --url 'https://api.sandbox.ovok.com/v1/signals/raw-alerts/7c2e9a4b-1f3d-4b8e-a6c5-2d9f0e1b3a7c' \
  --header "Authorization: Bearer ${OVOK_TOKEN}"
```
