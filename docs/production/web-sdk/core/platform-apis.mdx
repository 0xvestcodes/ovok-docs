---
title: Projects and platform APIs
description: Set up projects, manage project membership, configure features and settings, and manage localization.
---

# Projects and platform APIs

The React SDK includes typed calls for project onboarding and selected project administration. These methods are useful in an account console or onboarding flow, but the server remains authoritative for the caller's project role and permissions.

## Project and membership lifecycle

| Operation | SDK method | Typical use |
| --- | --- | --- |
| Read accounts and selectable projects | `getAccounts()`, `listAdministeredProjects()` | Let an administrator choose a project they can administer |
| Create and initialize a project | `createProject()`, `bootstrapProject()` | Create the project and apply initial setup |
| Read the active tenant code | `getProjectTenantCode()` | Populate a tenant-aware sign-in or app URL flow |
| List members | `listProjectMembers()` | Render the project membership table |
| Invite a member | `inviteProjectMember()` | Start an invitation flow for an eligible admin |
| Change membership status | `updateProjectMember()`, `removeProjectMember()` | Maintain access through the backend lifecycle |

A client-side admin screen should treat each operation as a request, not as proof that the user is an administrator. Handle `401`, `403`, conflict, and validation responses in the UI and refresh the membership view after a successful change.

## Features and settings are separate controls

A feature is a project capability. A setting is a project rule or value. Use the matching API; a setting is not a substitute for a capability switch, and neither is a user permission.

| Need | SDK methods | Semantics |
| --- | --- | --- |
| Read or replace project features | `getProjectFeatures()`, `updateProjectFeatures()` | The write replaces the full feature list. Read current features, modify the set, then submit the entire intended list. |
| Read all project settings | `getProjectSettings()` | Read the project settings map, including defaults and unset values represented by the server. |
| Set a boolean setting | `updateProjectSetting(key, value)` | Write one setting key. |
| Set or clear a text setting | `updateProjectTextSetting(key, value)` | Write a text value or send `null` to clear it. |

```ts
const { features } = await client.getProjectFeatures();
const next = new Set(features);

next.add('bots');
await client.updateProjectFeatures([...next]);

await client.updateProjectSetting('PATIENT_LOGIN_ENABLED', true);
await client.updateProjectTextSetting(
  'PATIENT_APP_URL',
  'https://patient.example',
);
```

The sample URL is illustrative. Project URL allowlists and setting prerequisites are enforced by the server. Before exposing controls, read [Settings and features](https://docs.ovok.com/settings-and-features), including each key's unset behavior and dependencies.

## Localization

Project localization methods include locale discovery and updates, translation records, and I18next document reads/writes. The SDK transports the project content; it does not automatically translate text just because a locale is configured.

Use `getLocales()` to discover configured locales, `listLocalizations()` or `getLocalization()` for localization content, and the update/delete methods to maintain a record. `getI18nextDocument()` and `updateI18nextDocument()` work with the project document format used by I18next-based apps. For client-side React integration, see the locale hooks in [React integration](./react.mdx).

## Tenant and deployment boundaries

Projects, nested project scope, tenant identity, allowed app URLs, and membership are platform contracts. Keep project selection explicit in admin experiences and avoid caching a project's settings across account changes. Use [Authentication](https://docs.ovok.com/authentication), [Access Policies](https://docs.ovok.com/access-policies), and [Settings and features](https://docs.ovok.com/settings-and-features) to design the complete authorization and configuration flow.
