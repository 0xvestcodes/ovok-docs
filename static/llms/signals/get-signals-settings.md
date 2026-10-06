---
title: Read project Signals settings
sidebar_label: Read project settings
description: "Read the Signals settings that apply to the caller’s project."
---

# Read project Signals settings

| Method | Path |
| --- | --- |
| `GET` | `/v1/signals/settings` |

[Shared authentication, project scope, and response conventions](/signals/connected-ovok#before-you-call-the-routes).

Reads the settings that apply to the caller's project. This can be the project's own Signals tenant or a tenant shared with other projects.

| Requirement or result | Details |
| --- | --- |
| Access policy | `signals_config:read` |
| Success | `200` with `tenant` and `settings` |
| `tenant` | `project` when the project has its own tenant; `shared` when settings are shared across projects. |

The `settings` object contains:

| Field | Meaning |
| --- | --- |
| `episodicAlerts` | Whether Signals alert episodes are enabled. An absent switch is read as `false`. |
| `synchronousMode` | The tenant's operational synchronous-mode flag. Changing it requires Super Admin. |
| `throttleLimit` | `null` means use the Signals default; `0` means no throttle limit; a positive integer is the configured limit. |

```bash
curl --request GET \
  --url 'https://api.sandbox.ovok.com/v1/signals/settings' \
  --header "Authorization: Bearer ${OVOK_TOKEN}"
```
