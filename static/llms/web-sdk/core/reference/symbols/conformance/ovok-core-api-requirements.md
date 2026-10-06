---
title: "OVOK_CORE_API_REQUIREMENTS"
description: "The non-FHIR HTTP routes used by"
---

# OVOK_CORE_API_REQUIREMENTS

The non-FHIR HTTP routes used by

**Kind:** Constant or variable  
**Package:** `@ovok/core`

### Import

```ts
import { OVOK_CORE_API_REQUIREMENTS } from '@ovok/core';
```

### TypeScript shape

```ts
{ readonly capability: { readonly method: "GET"; readonly path: "/fhir/{version}/metadata"; readonly group: "FHIR"; }; readonly nonFhir: ({ method: "POST"; path: string; group: string; } | { method: "PATCH"; path: string; group: string; } | { method: "GET"; path: string; group: string; } | { method: "DELETE"; path: string; group: string; } | { method: "PUT"; path: string; group: string; })[]; }
```

This symbol has no call parameters.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/conformance/api-requirements.ts#L17).
### Additional notes

**Ovok:** /core itself.

This is deliberately separate from OVOK_CORE_REQUIREMENTS: a FHIR
CapabilityStatement cannot describe ordinary auth, AI, or bot routes.
Billing is intentionally absent until Ovok has a supported billing SDK
contract.