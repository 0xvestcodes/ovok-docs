---
title: UI and data modules
description: Compose patient-facing mobile screens, measurement workflows, device flows, and data visualization.
---

# UI and data modules

The Mobile SDK gives you composable screens and workflow components rather than a fixed application shell. The app owns navigation, patient selection, copy, permission explanations, and the product workflow. Reuse a component where it fits; compose the exported pieces or build a custom screen when the product needs a different interaction.

## Root UI modules

| Module | What it provides | Use it for |
| --- | --- | --- |
| Authentication | Sign-in, registration, password reset, profile, session and account actions | Native user identity screens backed by the active client |
| Patient | Patient and profile UI | Patient-facing profile and patient context |
| Measurement | Measurement input and presentation components | Capture and present values with the correct units and state |
| Observation detail | Observation summaries and details | Inspect saved FHIR observation data |
| Questionnaire response form | Form components and hooks | Render questionnaire answers and submit responses |
| Bluetooth management | Pairing and device-flow components | Guide discovery and connection around the Bluetooth provider |
| Content and CMS | Content cards, lists, details and CMS helpers | Read and present configured app content |
| Diary and journal | Daily record and question/answer experiences | Collect and display patient-entered context |
| Theme, tile, tab and progress | Theme context and reusable visual primitives | Keep screens consistent while composing custom flows |
| Language switcher | Locale selection UI | Let the user choose among configured application languages |

## Composable workflow components

The `@ovok/native/ui` subpath exports higher-level building blocks:

| Component | Role in the flow |
| --- | --- |
| `ManualEntryForm` | Capture a value manually when there is no device reading |
| `SupportedDevicesCatalogList` | Show device catalog entries with localized names, images, and available details |
| `BluetoothStateNotice` | Explain that Bluetooth is unavailable or needs attention |
| `PairingFlow`, `NearbyDevicePrompt` | Guide the user through discovery and pairing |
| `EcgStripViewer` | Render ECG waveform data |
| `UrineTestResult` | Present supported urine-test results |
| `HealthImportCard` | Start or summarize a HealthKit/Health Connect import |
| `BackgroundSyncSetting` | Let the user manage the supported background-sync preference |
| `MeasurementTrendChart` | Display a measurement trend |
| `Calendar`, `PeriodCalendar` | Calendar-based selection and period tracking |

Read [Bluetooth](./bluetooth.mdx), [Health data](./health-data.mdx), and [Background work](./background-sync.mdx) for the native permissions and data lifecycle behind these components.

## Optional UI subpaths

Keep optional native integrations on their package subpaths so Metro only resolves their peer dependencies when your app uses them:

- `@ovok/native/ui` for composable health workflow components and chart UI.
- `@ovok/native/data-sync` for HealthKit and Health Connect authorization/import.
- `@ovok/native/background-sync` for durable BLE delivery and scheduled Android work.
- `@ovok/native/bt-device` and `@ovok/native/bt-device-instructions` for the catalog and manuals.
- `@ovok/native/pdf`, `@ovok/native/image`, `@ovok/native/picker-sheet`, `@ovok/native/socket`, and `@ovok/native/breathing-exercise` for optional presentation/runtime features.

The [API map](./public-api.mdx) lists each import path and its responsibilities. Follow its peer dependency notes when installing.

## Context and data flow

Screens that access Ovok data expect the provider setup from [App shell](./app-shell.mdx). Some also require an authenticated client and a selected patient. Bluetooth components additionally require the provider to own an active BLE manager; health import components require platform-specific authorization; socket features require a lifecycle-aware connection.

A component can request or display data, but the Ovok backend decides whether the current principal may access it. Keep access checks on the server and handle rejected requests as an application state.

## Clinical display and responsibility

Render the returned units, effective time, source, and status faithfully. Do not silently relabel units, treat missing values as zero, or infer an alert from a reading. If the app displays Signals results or supports a clinical workflow, read the backend [Signals](https://docs.ovok.com/signals), [Access Policies](https://docs.ovok.com/access-policies), and [Settings and features](https://docs.ovok.com/settings-and-features) documentation before choosing the UI behavior.
