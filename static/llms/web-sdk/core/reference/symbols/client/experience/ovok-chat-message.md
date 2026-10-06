---
title: "OvokChatMessage"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# OvokChatMessage

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { OvokChatMessage } from '@ovok/core';
```

### TypeScript shape

```ts
type OvokChatMessage = {
    reference: string;
    sender: string;
    content: string;
    sentAt: string;
    mode: "assistant" | "user" | "system";
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `reference` | `string` | — |
| `sender` | `string` | — |
| `content` | `string` | — |
| `sentAt` | `string` | — |
| `mode` | `"assistant" \| "user" \| "system"` | — |
### Learn the workflow

Continue with [Client Configuration](../../../../client-configuration.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/experience/types.ts#L173).