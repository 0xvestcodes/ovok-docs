---
title: Application APIs
description: Use typed SDK APIs for content, documents, email templates, video calls, consent, AI, and invitations.
---

# Application APIs

Beyond FHIR, `OvokClient` exposes typed helpers for application workflows. The project must be configured for each backend capability, and authenticated calls are still subject to project access policy.

| Domain | SDK surface | Ovok documentation |
| --- | --- | --- |
| CMS and published content | CMS document reads, legal pages, release notes, translations | [CMS](https://docs.ovok.com/cms) |
| Email template catalog | `getEmailTemplates()`, `useEmailTemplates()` | [Email templates](https://docs.ovok.com/email-templates) |
| Video calls | Appointment creation, access, and appointment listing | [Video calls](https://docs.ovok.com/video-calls) |
| Consent and documents | Consent signatures and document upload/download helpers | [FHIR and primitives](https://docs.ovok.com/primitives) |
| Invitations and sharing | Patient/practitioner invites and patient sharing | [Invitations](https://docs.ovok.com/invitations) |
| AI and translation | AI chat, AI FHIR search, text translation | [Working with AI agents](https://docs.ovok.com/working-with-ai-agents) |
| Bots | Execute a bot through the supported SDK method | [Ovok primitives](https://docs.ovok.com/primitives) |

Read the linked backend guide before designing a flow. It explains prerequisites, feature flags, project settings, route behavior, and server-side authorization that the SDK types cannot express on their own.

Billing is not part of the current `@ovok/core` contract. Do not build billing flows against guessed methods or routes.
