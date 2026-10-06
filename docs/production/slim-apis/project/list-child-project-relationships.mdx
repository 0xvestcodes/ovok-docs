---
title: List child project relationships
sidebar_label: List child project relationships
description: "List child project relationships using Ovok’s Slim API."
---

# List child project relationships


| Method | Path |
| --- | --- |
| `GET` | `/v1/slim/project/child` |

[Authentication](/authentication) · [Access policies](/access-policies)

Returns your current project together with its parent project and its direct child projects. Use it to build a project switcher or hierarchy view.

**Auth:** Bearer token for a practitioner, project admin or System Owner session. The caller's access policy must grant `AccessPolicy:read` (project admins skip this check).
**Scope:** The caller's project (from the token).

## Behaviour

- `currentProject` is the caller's project.
- `parentProject` is the project your project is a child of, or `null` when it has none.
- `childProjects` lists every direct child, with no cap. Grandchildren are not included.
- A child whose project no longer exists is left out.
- Each project carries `name` (the project id when it has none), `address`, `contact` and `settings`. `settings.timeZone` defaults to `Europe/Berlin`; `settings.trendsPeriod` defaults to `start: "09:00:00"` and `durationSeconds: 86400`.
- `GET /v2/slim/project/child` returns the same lists with a device count per project.


## Example

```bash
curl -X GET 'https://api.sandbox.ovok.com/v1/slim/project/child' \
  -H "Authorization: Bearer ${OVOK_TOKEN}"
```

## Successful response

`200` — Project relationships retrieved successfully.

## Errors

| Status | Meaning |
| --- | --- |
| `401` | The bearer token is missing or invalid, or the session carries no project. |
| `403` | The session is not a practitioner, admin or System Owner session, or its access policy lacks `AccessPolicy:read`. |
