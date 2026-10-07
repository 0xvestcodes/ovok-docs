---
title: Ovok Mobile SDK
description: Find the right guide, integration path, or component reference for @ovok/native
sidebar_position: 1
---

# Ovok Mobile SDK

`@ovok/native` is the React Native UI and mobile integration package for OVOK apps. It works alongside [`@ovok/core`](/native-sdk/guide/overview), which owns the OVOK client, authentication state, and server-facing FHIR context.

Use this page to choose a starting point, follow a feature guide, or jump to a component reference.

## Start with your goal

| If you want to… | Start here |
| --- | --- |
| Get a first screen running | [Quick start](/native-sdk/quick-start) |
| Install the SDK and configure native projects | [Installation and native setup](/native-sdk/guide/installation) |
| Build a complete app flow | [Build an app with the SDK](/native-sdk/guide/app-building) |
| Set up the app root and provider order | [App shell and providers](/native-sdk/guide/app-shell) |
| Understand package boundaries and lifecycle | [Architecture and lifecycle](/native-sdk/guide/architecture) |
| Find the right import path or exported symbol | [Public API map](/native-sdk/guide/public-api) |

## Follow a feature guide

| Feature | Guide | Reference |
| --- | --- | --- |
| Authentication | [Authentication](/native-sdk/guide/authentication) | [Auth components](/native-sdk/components/auth/) |
| Bluetooth measurements | [Bluetooth](/native-sdk/guide/bluetooth) | [Bluetooth management](/native-sdk/components/bt-management/) · [Device catalog](/native-sdk/guide/device-catalog) |
| HealthKit and Health Connect | [Health data](/native-sdk/guide/health-data) | [Data sync components](/native-sdk/components/data-sync/) |
| Background delivery | [Background sync](/native-sdk/guide/background-sync) | [Background sync components](/native-sdk/components/background-sync/) |
| CMS content and translations | [CMS](/native-sdk/guide/cms) | [CMS hooks](/native-sdk/components/cms/) |
| App UI | [App UI guide](/native-sdk/guide/ui-modules) | [UI components](/native-sdk/components/ui/) · [Reusable flows](/native-sdk/guide/reusable-flows) |
| Progress indicators | [Progress bars](/native-sdk/guide/progress-bar) · [Progress ring](/native-sdk/guide/progress-ring) | [ProgressBar](/native-sdk/components/progress-bar/) · [ProgressRing](/native-sdk/components/progress-ring/) |
| Logs and telemetry | [Observability](/native-sdk/guide/observability) | [Helpers](/native-sdk/components/helpers/) |

For setup failures, platform permission issues, or integration questions, see [Troubleshooting](/native-sdk/guide/troubleshooting).

## Browse component reference

### App features

[Authentication](/native-sdk/components/auth/) · [Content](/native-sdk/components/content/) · [Questionnaire response forms](/native-sdk/components/questionnaire-response-form/) · [Patient](/native-sdk/components/patient/) · [Measurement](/native-sdk/components/measurement/) · [Observation detail](/native-sdk/components/observation-detail/) · [Diary](/native-sdk/components/diary/) · [Journal](/native-sdk/components/journal/) · [CMS hooks](/native-sdk/components/cms/)

### Native integrations

[Bluetooth management](/native-sdk/components/bt-management/) · [Device catalog](/native-sdk/components/bt-device/) · [Device instructions](/native-sdk/components/bt-device-instructions/) · [Data sync](/native-sdk/components/data-sync/) · [Background sync](/native-sdk/components/background-sync/) · [PDF viewer](/native-sdk/components/pdf/) · [Socket](/native-sdk/components/socket/)

### UI foundations and utilities

[Theme](/native-sdk/components/theme/) · [Tabs](/native-sdk/components/tab/) · [Tiles](/native-sdk/components/tile/) · [Settings](/native-sdk/components/setting/) · [Picker sheet](/native-sdk/components/picker-sheet/) · [Progress bar](/native-sdk/components/progress-bar/) · [Progress ring](/native-sdk/components/progress-ring/) · [Language switcher](/native-sdk/components/language-switcher/) · [Breathing exercise](/native-sdk/components/breathing-exercise/) · [Helpers](/native-sdk/components/helpers/) · [Optimized image](/native-sdk/components/optimized-image/) · [Polyfills](/native-sdk/components/polyfills/) · [API reference](/native-sdk/reference)

## Choose an import path

The package root exports the shared app UI and Bluetooth-management APIs. Optional native integrations have subpath imports so an app can include only the features it uses. The [Public API map](/native-sdk/guide/public-api) lists each supported path.

```tsx
import { BTProvider, ThemeProvider } from "@ovok/native";
import { DataSync } from "@ovok/native/data-sync";
```

The full SDK uses native modules. Use an Expo development build or another native React Native build; Expo Go cannot load all of the SDK's native integrations. See [Installation and native setup](/native-sdk/guide/installation) before building.

## For contributors

[Release and development](/native-sdk/guide/release-and-development) explains the repository workflow. [Documentation status](/native-sdk/guide/documentation-status) records the current guide and reference coverage.
