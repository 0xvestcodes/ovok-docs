---
title: "CreateAiSessionResponse"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# CreateAiSessionResponse

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Interface  
**Package:** `@ovok/core`

### Import

```ts
import { CreateAiSessionResponse } from '@ovok/core';
```

### TypeScript shape

```ts
interface CreateAiSessionResponse {
    title: string;
    reference: `Communication/${string}`;
    participant: string;
    messages: Message[];
    assistant: Assistant;
}
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `title` | `string` | — |
| `reference` | `` `Communication/${string}` `` | — |
| `participant` | `string` | — |
| `messages` | `Message[]` | — |
| `assistant` | `Assistant` | — |
### Learn the workflow

Continue with [Client Configuration](../../../../client-configuration.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/chat/ai/types/CreateAiSessionResponse.ts#L1).