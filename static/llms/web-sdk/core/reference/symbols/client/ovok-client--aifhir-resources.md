---
title: "OvokClient.AIFhirResources"
description: "AI FHIR Search uses LLMs for FHIR query planning and execution.\nAfter the LLM generates the FHIR query plan, it's executed against the server\nto generate the results, and"
---

# OvokClient.AIFhirResources

AI FHIR Search uses LLMs for FHIR query planning and execution.
After the LLM generates the FHIR query plan, it's executed against the server
to generate the results, and then the results are used to create a summary response.

**Kind:** Class method  
**Package:** `@ovok/core`

### Import

```ts
import { OvokClient } from '@ovok/core';
```

### TypeScript signatures

```ts
AIFhirResources(request: AIFhirRequest): Promise<AIFhirResponse>
```

| Parameter | Type | Details |
| --- | --- | --- |
| `request` | `AIFhirRequest` | The search request containing the text to search for |

**Returns:** `Promise<AIFhirResponse>`.

### Class

This method is available on [`OvokClient`](./ovok-client.mdx).
### Learn the workflow

Continue with [Client Configuration](../../../client-configuration.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/ai-fhir/methods/AIFhirResources.ts#L15).
### Additional notes

**Warning:** The search may fail or return hallucinated results due to the nature of LLMs.