---
title: Ovok TypeScript SDK
description: Build web and server applications with the typed Ovok client and React hooks.
---

# Build with `@ovok/core`

`@ovok/core` is the TypeScript SDK for applications built on Ovok. It combines the inherited FHIR client with typed helpers for authentication, measurements, questionnaires, project APIs, Slim, Signals, and other application workflows.

This SDK guide focuses on how to use the package. For backend concepts and configuration, use the [Ovok platform documentation](https://docs.ovok.com/).

## Choose a starting point

| If you need to… | Start here |
| --- | --- |
| Install the SDK and make a first request | [Get started](/web-sdk/core/getting-started) |
| Configure the API host, FHIR version, and storage | [Configure the client](/web-sdk/core/client-configuration) |
| Use the provider and React hooks | [React integration](/web-sdk/core/react) |
| Save clinical measurements | [FHIR and observations](/web-sdk/core/fhir-and-observations) |
| Queue measurement writes while offline | [Offline measurements](/web-sdk/core/offline-measurements) |
| Use authentication and account flows | [Authentication](/web-sdk/core/authentication) |
| Find a typed API by domain | [SDK surface](/web-sdk/core/api-surface) |

## The SDK and the platform

Your application uses the SDK to call Ovok. Ovok remains responsible for server-side authentication, project boundaries, access policies, feature gates, and FHIR behavior. A typed client method does not grant a caller permission to use its backend route.

For platform fundamentals, continue with [FHIR basics](https://docs.ovok.com/fhir-basics), [authentication](https://docs.ovok.com/authentication), [access policies](https://docs.ovok.com/access-policies), and [settings and features](https://docs.ovok.com/settings-and-features).

## SDK package

```bash
npm install @ovok/core
```

The public package entry exports `OvokClient`, the React provider and hooks, observation utilities, offline queue types, and domain-specific API types. See the [SDK surface](/web-sdk/core/api-surface) for the main entry points.
