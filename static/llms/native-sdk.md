---
title: Build native apps with Ovok
description: A practical guide to the @ovok/native React Native SDK.
---

# Build native apps with Ovok

`@ovok/native` gives a React Native application Ovok-branded screens and native integrations for Bluetooth devices, Apple HealthKit, and Android Health Connect. Pair it with [`@ovok/core`](https://docs.ovok.com/web-sdk) for the authenticated client and backend APIs.

The SDK supplies components and native integration primitives. Your app still owns its navigation, project configuration, permission explanations, and decisions about when collected data is shared.

## Choose a starting point

| If you need to… | Start here |
| --- | --- |
| Install the packages and run a native build | [Get started](/native-sdk/getting-started) |
| Set up the client, theme, and providers | [Compose the app shell](/native-sdk/app-shell) |
| Add sign-in and account screens | [Authentication](/native-sdk/authentication) |
| Connect a Bluetooth device | [Bluetooth](/native-sdk/bluetooth) |
| Import health data with user permission | [Health data](/native-sdk/health-data) |
| Deliver readings when the app is in the background | [Background work](/native-sdk/background-sync) |
| Find exports and package entry points | [API map](/native-sdk/public-api) |

## Start with the platform guides

Before building a clinical workflow, review Ovok’s [FHIR basics](https://docs.ovok.com/fhir-basics), [authentication](https://docs.ovok.com/authentication), [access policies](https://docs.ovok.com/access-policies), and [settings and features](https://docs.ovok.com/settings-and-features). These describe server behavior that a mobile client cannot replace.

For device-to-platform ingestion, see [OVOK IoT](https://docs.ovok.com/data-ingestion/ovok-iot-service). For alert workflows, read [Signals](https://docs.ovok.com/signals). The native SDK’s health import and Bluetooth features are application integrations; they do not decide clinical significance or bypass the project’s server-side rules.
