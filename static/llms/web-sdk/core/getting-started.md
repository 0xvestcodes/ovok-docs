---
title: Get started
description: Install @ovok/core, configure an Ovok client, and check the backend capabilities.
---

# Get started

This walkthrough creates an `OvokClient` and reads Ovok's FHIR capability statement. It confirms that the client can reach the selected API environment before you build an application flow.

## 1. Install

```bash
npm install @ovok/core
```

The SDK provides a typed FHIR client and React hooks for building Ovok applications. If your app uses the React hooks, install React as well; see [React integration](./react.mdx).

## 2. Create a client

```ts
import { OvokClient } from '@ovok/core';

export const ovok = new OvokClient({
  baseUrl: 'https://api.sandbox.ovok.com',
  fhirUrlPath: '/fhir/R4/',
});
```

`baseUrl` is the API origin. `fhirUrlPath` selects the FHIR endpoint path. The client accepts standard FHIR client options, plus Ovok-specific options such as `socialLoginClientId` and `offlineQueue`; see [client configuration](./client-configuration.mdx).

## 3. Confirm the backend contract

```ts
const capabilityStatement = await ovok.getCapabilityStatement();
const publicEndpoints = await ovok.getPublicApiEndpoints();
```

The capability statement describes the FHIR operations exposed by the server. `getPublicApiEndpoints()` extracts Ovok's published non-FHIR endpoints from that statement. Both methods default to FHIR R4 and accept `R4` or `R5`.

Read [FHIR resources and operations](https://docs.ovok.com/api/fhir/r4) for the backend API reference. A method may require a backend release that is newer than the SDK package; capability discovery helps you confirm what the selected environment publishes.

## 4. Continue with an application flow

Choose a flow based on the product you are building:

- [Add React hooks](./react.mdx) for client-rendered UI.
- [Save observations](./fhir-and-observations.mdx) for health measurements.
- [Add sign-in](./authentication.mdx) and read the [authentication guide](https://docs.ovok.com/authentication).
- [Build against Slim APIs](./slim-apis.mdx) for typed operational views.

The sandbox is for development. Use the production API only after you have configured the production project and verified the matching backend contracts.
