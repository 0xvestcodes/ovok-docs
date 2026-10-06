---
title: Mobile SDK API map
description: Find the public entry points, feature modules, and optional subpaths exported by @ovok/native.
---

# Mobile SDK API map

For a page for every exported function, hook, component, type, and public class method, browse the [complete API reference](./reference/index.mdx). This overview remains the module map; the generated reference is the symbol-by-symbol contract.

Import from `@ovok/native` or a documented `@ovok/native/<module>` subpath. The public export map in the installed package is the contract. Do not import from internal `src/` paths or compiled build directories.

## Root entry

| Feature area | Typical exports | What it is for |
| --- | --- | --- |
| Account UI | `SignIn`, `Register`, `ResetPassword`, `ProfileForm`, `LogoutButton`, `DeleteAccountButton`, session hooks | Native identity and account screens backed by the React SDK client |
| Bluetooth runtime | `BTProvider`, `BTManager`, device hooks, accepted-device types and built-in declarations | Discovery, connection lifecycle, measurement decoding and device state |
| Patient and clinical UI | Patient, measurement, Observation detail, and questionnaire response components | Present and capture application data |
| Shared presentation | Theme, tiles, tabs, progress, diary, journal, content cards, and language switcher | Reusable user-facing building blocks |
| Native bootstrap | `initializeOvokNativeRuntime`, `ExpoClientStorage`, crypto and socket setup helpers | Prepare runtime APIs and provide durable client storage |

## Optional subpaths

| Import path | Feature | Notes |
| --- | --- | --- |
| `@ovok/native/background-sync` | Background work, persistence, Android WorkManager tasks, notification helpers | Background execution is constrained by OS policy; the app restores identity and context. |
| `@ovok/native/breathing-exercise` | Breathing exercise screen and hooks | UI module; app owns clinical program selection. |
| `@ovok/native/bt-device` | Supported-device catalog, images, device list and hooks | See [Device catalog](./device-catalog.mdx) for supported-profile distinctions and image credits. |
| `@ovok/native/bt-device-instructions` | Device instruction and manual viewer | Check whether the selected device has a manual URL in its catalog entry. |
| `@ovok/native/data-sync` | HealthKit and Health Connect permission and import components | Platform-specific permissions and record identifiers are not interchangeable. |
| `@ovok/native/image` | Optimized remote image helpers | Use for remote product/content imagery rather than bypassing the host app's image policy. |
| `@ovok/native/pdf` | Native PDF viewer | Requires native PDF peer dependencies and a development build. |
| `@ovok/native/picker-sheet` | Picker sheet and wheel selection controls | Optional bottom-sheet integration may need a host provider. |
| `@ovok/native/socket` | Socket provider, connection hooks, and event helpers | Connect only after restoring the correct client/session lifecycle. |
| `@ovok/native/ui` | Composable app-flow UI, charts, manual-entry and health-import integrations | Components depend on the contexts documented by the exported API. |

## Install only the modules you use

Many modules depend on native peer packages such as the BLE manager, HealthKit/Health Connect bridges, secure storage, PDF support, image rendering, or bottom-sheet UI. Install versions compatible with the React Native/Expo version in your application. With Expo, prefer `npx expo install` so the selected native versions match the project.

After changing native dependencies, plugins, permissions, entitlements, or service declarations, rebuild and reinstall the native development client. A JavaScript refresh cannot add native code to an existing binary.

## Runtime and provider dependencies

Call `initializeOvokNativeRuntime()` once during startup before creating the client. Provide one `OvokClient` from `@ovok/core` through `OvokProvider`, then mount the SDK theme and any optional providers used by the selected screens. See [App shell](./app-shell.mdx).

The UI modules provide building blocks; the application decides navigation, patient selection, permission education, request-state presentation, and how a clinical workflow is presented to the user.

## Related Ovok references

- [React SDK](https://docs.ovok.com/web-sdk) for client configuration and backend calls.
- [FHIR R4 resources](https://docs.ovok.com/api/fhir/r4) and [FHIR basics](https://docs.ovok.com/fhir-basics) for data contracts.
- [Authentication](https://docs.ovok.com/authentication), [Access Policies](https://docs.ovok.com/access-policies), and [Settings and features](https://docs.ovok.com/settings-and-features) for server-side controls.
- [Signals](https://docs.ovok.com/signals) for connected alert workflows.
