---
title: "OvokClient.listLocalizations"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# OvokClient.listLocalizations

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Class method  
**Package:** `@ovok/core`

### Import

```ts
import { OvokClient } from '@ovok/core';
```

### TypeScript signatures

```ts
listLocalizations(language: string, params?: OvokLocalizationQuery): Promise<{ total: number; resources: OvokLocalization[]; }>
```

| Parameter | Type | Details |
| --- | --- | --- |
| `language` | `string` | — |
| `params` | `OvokLocalizationQuery` | — |

**Returns:** `Promise<{ total: number; resources: OvokLocalization[]; }>`.

### Class

This method is available on [`OvokClient`](./ovok-client.mdx).
### Learn the workflow

Continue with [Client Configuration](../../../client-configuration.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/platform/methods.ts#L175).