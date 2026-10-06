---
title: "OVOK_CORE_REQUIREMENTS"
description: "What a server must support for `@ovok/core` to work.\n\n`implementation` is absent deliberately — FHIR forbids it for any kind but\n`instance`, and a client library has no e"
---

# OVOK_CORE_REQUIREMENTS

What a server must support for `@ovok/core` to work.

`implementation` is absent deliberately — FHIR forbids it for any kind but
`instance`, and a client library has no endpoint to describe anyway. It
cannot serve this at `/metadata`; it is published as a static artifact and
exported so a consumer can compare it against a server's own statement.

NOT DESCRIBED HERE, because a CapabilityStatement structurally cannot:
seven of the SDK's ten HTTP call sites are ordinary REST, not FHIR —
`POST /ai/session`, `POST /ai/fhir/search`, `POST /bots?identifier=`, and
the auth surface (register, change-password, reset-password, Apple and
Google sign-in, account deletion). Those are OpenAPI's job and are
documented there. A conformance resource pretending to carry them would be
readable by no FHIR client and no OpenAPI tool.

**Kind:** Constant or variable  
**Package:** `@ovok/core`

### Import

```ts
import { OVOK_CORE_REQUIREMENTS } from '@ovok/core';
```

### TypeScript shape

```ts
CapabilityStatement
```

This symbol has no call parameters.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/conformance/capability-requirements.ts#L32).