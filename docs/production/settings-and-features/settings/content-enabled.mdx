---
title: CONTENT_ENABLED
sidebar_label: CONTENT_ENABLED
sidebar_position: 13
description: A marker the Ovok Console sets when you enable the CMS. It is stored, but no Ovok route reads it.
---

# CONTENT_ENABLED

A Boolean marker that the Ovok Console sets when you enable the [CMS](/cms). Ovok's public-delivery routes do not read this setting directly. The Console also provisions the CMS environment and manages authoring access and billing, so changing only this key through the settings API does not enable or disable the complete CMS workflow.

| | |
| --- | --- |
| Type | Boolean setting |
| Change with | `PUT /v1/project/settings/CONTENT_ENABLED` |
| Who can change it | Project admin |
| When unset | Reads as `false`; the value has no effect either way |
| Set on new projects | Not set by any project-creation route |
| Set by | The Console, when you enable the CMS |
| Effect today | None. The CMS routes do not check it. |

## Why it is listed

`CONTENT_ENABLED` is one of the keys that `GET /v1/project/settings` returns and `PUT /v1/project/settings/:key` accepts, so it appears in the `settings` record of every project.

```bash
curl --request PUT \
  --url 'https://api.sandbox.ovok.com/v1/project/settings/CONTENT_ENABLED' \
  --header "Authorization: Bearer ${OVOK_TOKEN}" \
  --header 'Content-Type: application/json' \
  --data '{"enabled":true}'
```

The response is the full settings record, so you can confirm the value was stored. Storing it changes no behaviour.

## Gotchas

- **Do not use it as a feature gate.** Public-delivery routes do not check the setting itself. CMS access also depends on the project's CMS environment and Console-managed authoring access.
- **Read it as a marker, not the whole CMS state.** `true` records that the Console enabled the CMS. The Console workflow also provisions the CMS environment and manages billing; use the Console to enable or disable the CMS.
- **It is not a project feature.** Features are the names you manage with `PATCH /v1/projects/me/features`; this key lives with the settings, and enabling it does not add anything to the feature list.
- **Writes still follow the normal rules.** Admin only, and a concurrent change answers `409`; read the settings again and retry.

## Related

- [CMS](/cms), the feature the Console enables with it
- [MAILING_ENABLED](/settings-and-features/settings/mailing-enabled)
- [Settings and features](/settings-and-features#reserved-settings)
