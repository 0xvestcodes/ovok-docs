---
title: "OvokCreateChatSession"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types below document its published contract."
---

# OvokCreateChatSession

No behavioral description is attached to this declaration. The public signature, parameter and return types below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { OvokCreateChatSession } from '@ovok/core';
```

### TypeScript shape

```ts
type OvokCreateChatSession = {
    assistant: OvokChatAssistant;
    participant: string;
    title?: string;
    messages: {
        sender: string;
        content: string;
        mode?: "assistant" | "user" | "system";
    }[];
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `assistant` | `OvokChatAssistant` | — |
| `participant` | `string` | — |
| `title` | `string` | Optional. — |
| `messages` | `{ sender: string; content: string; mode?: "assistant" \| "user" \| "system"; }[]` | — |
### Learn the workflow

Continue with [Client Configuration](../../../../client-configuration.mdx) for the workflow context and examples.
