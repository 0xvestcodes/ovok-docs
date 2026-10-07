---
title: Polyfills and runtime setup
description: Initialize runtime APIs required by OvokClient
sidebar_position: 1
---

# Polyfills and runtime setup

The runtime APIs are exported from the package root because they must run before the
client is created. `polyfillOvokWebAPIs` is the preferred initializer for new code.

```ts
import {
  ExpoClientStorage,
  polyfillOvokWebAPIs,
} from "@ovok/native";

polyfillOvokWebAPIs();

const storage = new ExpoClientStorage();
```

## Public exports

| Export | Purpose |
| --- | --- |
| `polyfillOvokWebAPIs` | Installs the web APIs required by the mobile Medplum/Ovok client |
| `cleanupMedplumWebAPIs` | Removes the installed polyfills for tests or controlled teardown |
| `cleanupOvokNativeRuntime` | Preferred alias for `cleanupMedplumWebAPIs` |
| `ExpoClientStorage` | Client storage implementation backed by Expo storage primitives |
| `ExtendedExpoCrypto` | Expo-compatible crypto implementation |
| `IExpoClientStorage` | Storage adapter type |
| `PolyfillEnabledConfig` | Optional polyfill configuration type |
| `initWebSocketManager` | Initializes the WebSocket manager used by the client runtime |

Call `polyfillOvokWebAPIs` once from the application entry point, before creating or
using `OvokClient`. Do not call it during render or once per screen. The former
`polyfillMedplumWebAPIs` and `initializeOvokNativeRuntime` names remain available as
deprecated aliases; use `polyfillOvokWebAPIs` for new code. Use
`cleanupMedplumWebAPIs` or its `cleanupOvokNativeRuntime` alias only when a test or
controlled runtime teardown needs to remove the globals.

## Storage and credentials

`ExpoClientStorage` provides the client storage boundary; it does not decide which
account or patient is active. For credentials needed after an Android background
relaunch, use the dedicated adapter from
[`@ovok/native/background-sync`](/native-sdk/components/background-sync).

## Public import boundary

There is no documented `@ovok/native/polyfills` subpath in the package export map.
Import these APIs from `@ovok/native` even when the rest of the app uses focused
subpaths.
