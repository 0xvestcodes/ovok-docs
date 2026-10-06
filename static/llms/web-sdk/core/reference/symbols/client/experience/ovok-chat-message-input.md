---
title: "OvokChatMessageInput"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# OvokChatMessageInput

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { OvokChatMessageInput } from '@ovok/core';
```

### TypeScript shape

```ts
type OvokChatMessageInput = {
    content: string;
    sender: string;
    mode?: "assistant" | "user" | "system";
    replyTo?: string;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `content` | `string` | — |
| `sender` | `string` | — |
| `mode` | `"assistant" \| "user" \| "system"` | Optional. — |
| `replyTo` | `string` | Optional. — |
### Learn the workflow

Continue with [Client Configuration](../../../../client-configuration.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/experience/types.ts#L218).