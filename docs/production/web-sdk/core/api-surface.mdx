---
title: React SDK API map
description: A feature-by-feature map of the public client, React hooks, types, and platform references.
---

# React SDK API map

For a page for every exported function, hook, component, type, and public client method, browse the [complete API reference](./reference/index.mdx). This overview remains the feature map; the generated reference is the symbol-by-symbol contract.

Import SDK APIs from `@ovok/core`. The package entry exposes `OvokClient`, React provider and hooks, observation services, offline queue types, conformance helpers, and typed domain APIs.

```ts
import {
  MeasurementTypeKey,
  OvokClient,
  OvokProvider,
  useClient,
  useSaveMeasurement,
} from '@ovok/core';
```

## Feature map

| Feature | Client surface | React surface | Guidance |
| --- | --- | --- | --- |
| Client and conformance | `getCapabilityStatement()`, `getPublicApiEndpoints()` | `useCapabilityStatement()`, `usePublicApiEndpoints()` | [Get started](./getting-started.mdx) |
| Authentication | `login()`, `googleLogin()`, `appleLogin()`, `register()`, `registerPractitioner()`, password recovery, session methods | Account/auth hooks and client methods | [Authentication](./authentication.mdx) |
| FHIR data | Standard resource reads, searches, writes and transactions | `useObservations()`, patient resource hooks | [FHIR and observations](./fhir-and-observations.mdx) |
| Measurement services | `generateObservationBodiesByMeasurement()`, `saveMeasurement()`, `saveObservations()`, `getLatestObservationsByCodes()` | `useSaveMeasurement()`, `useUrineTests()`, `useEcgRecording()` | [Measurements](./fhir-and-observations.mdx) |
| Offline measurements | Queue options, result types, `flushOfflineMeasurementQueue()` | Use the client from your connectivity/resume handler | [Offline measurements](./offline-measurements.mdx) |
| Questionnaires | Populate, submit, extract, and transaction helpers | Patient questionnaire and extraction hooks | [Questionnaires](./questionnaires.mdx) |
| Projects and settings | Project creation/bootstrap, membership, feature and setting methods | Project, locale and setting hooks | [Platform APIs](./platform-apis.mdx) |
| Slim operations | Patient/device lists, telemetry, live devices, notifications and alarms | `useSlimPatients()`, `useSlimDevices()`, telemetry and notification hooks | [Slim APIs](./slim-apis.mdx) |
| Signals | Enrollment, thresholds, alerts, acknowledgement, notes and settings | `useSignalsAlerts()`, threshold and mutation hooks | [Signals](./signals.mdx) |
| Patient workflows | Profile, dashboard, measurements, devices, schedules, slots, appointments, care plans, notices and questionnaires | `usePatientDashboard()` and patient hooks | [FHIR and observations](./fhir-and-observations.mdx) |
| Application experience | CMS, consent, documents, content, invites, video calls, translation and chat | CMS, email, invitation, consent, document and video hooks | [Application APIs](./application-apis.mdx) |
| Sharing and collaboration | Patient-sharing invitations, redemption, settings and revocation; change history and notification notes | Sharing, change-history, and notes hooks | [Application APIs](./application-apis.mdx) |
| Errors | Ovok, rate-limit, sign-in-required, registration and Signals error helpers | Handle errors at request boundaries | [Errors and retries](./errors-and-retries.mdx) |

## Common React hooks

| Hook group | Examples |
| --- | --- |
| Client context | `useClient()` |
| Request/mutation primitives | `useOvokRequest()`, `useOvokMutation()` |
| Project | `useAdministeredProjects()`, `useProjectSettings()`, `useProjectFeatures()` |
| Patient | `useCurrentPatientProfile()`, `usePatientDashboard()`, `usePatientMeasurementHistory()`, `usePatientQuestionnaires()` |
| Slim | `useSlimPatients()`, `useSlimDevices()`, `useSlimDeviceTelemetry()`, `useSlimNotifications()` |
| Signals and notes | `useSignalsAlerts()`, `useSignalsThresholds()`, `useSignalsAlertNotes()` |
| Content and app experience | `useCmsDocuments()`, `useContent()`, `useDocuments()`, `useEmailTemplates()`, `useVideoCallAppointments()` |
| Sharing and consent | `usePatientSharing()`, `useConsentSignature()`, `useSetMedicalConsent()` |

## Client-only methods and hook coverage

The client has the broadest surface. A workflow may have a client method but no dedicated hook; call the method through `useClient()` inside a React component or from the framework-independent client where appropriate. Hooks are convenience wrappers for request state and cache invalidation, not a separate backend contract.

## Capability discovery

`getCapabilityStatement('R4' | 'R5')` reads the selected FHIR capability statement. `getPublicApiEndpoints()` extracts Ovok's published non-FHIR routes from that statement. These calls help verify what an environment advertises; they do not prove that a project feature is enabled or that an individual can access a route.

The package exports `OVOK_CORE_REQUIREMENTS` and `OVOK_CORE_API_REQUIREMENTS` for conformance checks. FHIR operations and non-FHIR routes are separate contracts, so inspect both when validating a deployment.

## Version and authorization boundaries

- Match the SDK package version to the server release that supports the method or route.
- Review [compatibility](./compatibility.mdx) before changing React, runtime, or peer dependency versions.
- Use the installed TypeScript declarations as the source of truth for parameters and response types.
- Expect server-side authorization, project settings, and feature gates to reject a request even when the SDK call compiles.
- Do not infer clinical meaning from a successful data read. The SDK transports and shapes application data; the application and clinical workflow define how it is presented.
- Use the backend documentation for route prerequisites, security, request/response details, and release compatibility.

## Explicitly out of scope

The current package does not define a billing API. Do not infer billing methods from the management console or invent endpoints.
