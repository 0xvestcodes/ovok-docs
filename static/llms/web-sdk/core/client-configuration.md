---
title: Configure the client
description: Configure API origin, FHIR path, storage, and optional SDK capabilities.
---

# Configure the client

`OvokClient` provides the FHIR client surface used by Ovok applications, with additional options for Ovok workflows. Keep the environment and storage choices explicit so every part of the app uses the same authenticated client.

## API origin and FHIR path

```ts
import { OvokClient } from '@ovok/core';

const client = new OvokClient({
  baseUrl: 'https://api.sandbox.ovok.com',
  fhirUrlPath: '/fhir/R4/',
});
```

`baseUrl` is the API origin. `fhirUrlPath` is the FHIR path used by the client. `apiUrl` is not an `OvokClient` option. Keep the trailing slash in the FHIR path as shown.

Ovok's FHIR resources, search behavior, and operation availability are backend contracts. Start with [FHIR basics](https://docs.ovok.com/fhir-basics) and the [FHIR R4 reference](https://docs.ovok.com/api/fhir/r4).

## Storage and login state

Pass a compatible `storage` adapter when the application needs persistent client state. The same durable adapter is required for the optional offline measurement queue. Choose storage to match your app's security and lifecycle requirements; do not treat browser storage as a replacement for server-side access control.

```ts
const client = new OvokClient({
  baseUrl: 'https://api.sandbox.ovok.com',
  fhirUrlPath: '/fhir/R4/',
  storage,
});
```

`storage` above is the adapter your application provides. See [offline measurements](./offline-measurements.mdx) before enabling queued writes.

When using the default `ClientStorage`, set `storagePrefix` to namespace keys shared in browser `localStorage`. Each client then reads and clears only keys with its prefix, leaving other clients and unrelated app data untouched. If you provide a custom `storage` adapter, it is used as-is; namespace its keys in that adapter.

## Optional client options

| Option | Purpose |
| --- | --- |
| `socialLoginClientId` | Client identifier used by the SDK's social login methods. |
| `offlineQueue` | Opt in to durable measurement queuing and configure retry behavior. |
| `storage` | Client storage adapter; required when the offline queue is enabled. |
| `storagePrefix` | Prefix for keys when using the default `ClientStorage`; useful when multiple clients share browser storage. |

Use [authentication](./authentication.mdx) for sign-in methods, [project settings and features](https://docs.ovok.com/settings-and-features) for server-side project configuration, and [access policies](https://docs.ovok.com/access-policies) for what authenticated users may read or write.

## Discover the selected environment

```ts
const statement = await client.getCapabilityStatement('R4');
const endpoints = await client.getPublicApiEndpoints('R4');
```

Use these calls during development or diagnostics to inspect what the connected server advertises. They do not replace backend authorization checks, and they do not guarantee that a feature is enabled for a particular project.
