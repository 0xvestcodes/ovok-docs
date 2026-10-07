---
title: Application APIs
description: Build content, consent, document, invite, video, AI, sharing, and collaboration experiences.
---

# Application APIs

The React SDK includes application-level APIs alongside FHIR and remote-monitoring operations. These helpers cover the workflows an application needs around clinical records: content, consent, files, invitations, communications, and user-facing experiences.

A helper does not bypass project configuration or authorization. Check the linked backend guide before building the UI, and handle structured errors as part of each flow.

## Application feature inventory

| Domain | What the SDK supports | Main client methods / hooks | Backend guide |
| --- | --- | --- | --- |
| CMS and public content | Read a document by collection and slug, list paginated documents, load legal pages, release notes, and translations | `getCmsDocument()`, `listCmsDocuments()`, `getLegalPage()`, `listReleaseNotes()`, `getTranslations()`; `useCmsDocuments()`, `useTranslations()` | [CMS](https://docs.ovok.com/cms) |
| Email template catalog | Read configured email-template metadata for a project | `getEmailTemplates()`; `useEmailTemplates()` | [Email templates](https://docs.ovok.com/email-templates) |
| Consent | Read or record legal and medical consent; request an e-signature workflow | `getLegalConsent()`, `setLegalConsent()`, `getMedicalConsent()`, `setMedicalConsent()`, `requestConsentSignature()`; `useConsentSignature()` | [Consent and documents](https://docs.ovok.com/primitives) |
| Documents | Start uploads, list documents, get private or public download URLs, update metadata, replace, and delete | `createDocumentUpload()`, `listDocuments()`, `getDocumentDownloadUrl()`, `updateDocumentMetadata()`, `deleteDocument()`; `useDocuments()` | [Documents](https://docs.ovok.com/primitives) |
| Invitations | Invite a patient or practitioner and accept the matching invitation | `invitePatient()`, `invitePractitioner()`, `acceptInvite()`, `parseAcceptInviteLink()`; invite hooks | [Authentication and invitations](https://docs.ovok.com/authentication) |
| Patient sharing | Create, redeem, list, update settings for, and revoke patient sharing grants | `createPatientSharingInvite()`, `redeemPatientSharingInvite()`, `listPatientSharing()`, `getPatientSharingSettings()`, `updatePatientSharingSettings()`, `revokePatientSharing()`; sharing hooks | [FHIR consent and sharing](https://docs.ovok.com/fhir-basics) |
| Video calls | Manage appointments, issue participant access, and send call lifecycle notifications | `createVideoCallAppointment()`, `listVideoCallAppointments()`, `createVideoCallUserAccess()`, `createVideoCallGuestAccess()`; video hooks | [Video calls](https://docs.ovok.com/video-calls) |
| Content management | Search, create, update, delete, and copy content where the project route permits it | `searchContent()`, `getContent()`, `createContent()`, `updateContent()`, `deleteContent()`, `copyContentFromParent()` | [CMS](https://docs.ovok.com/cms) |
| AI experiences | Create chat sessions and messages, list session history, translate text, and run FHIR search helpers | AI session methods, `searchAIFhir()`, `translate()` | [Build with AI](https://docs.ovok.com/working-with-ai-agents) |
| Bots | Execute an Ovok Bot through the supported client method | `executeBot()` | [Ovok primitives](https://docs.ovok.com/primitives) |
| Notifications and notes | Read operational notifications and add or maintain notes where allowed; inspect Signals alert notes | Notification methods and notification hooks | [Slim APIs](https://docs.ovok.com/slim-apis), [Signals](https://docs.ovok.com/signals) |
| Change history | Query the project's exposed change-history feed | `listChangeHistory()`; `useChangeHistory()` | [Access policies](https://docs.ovok.com/access-policies) |

## Build complete flows, not isolated buttons

A good application flow handles the full lifecycle: prerequisites, loading state, input validation, success, failure, retry, and follow-up navigation. For example, an upload flow should create the upload intent, transfer the file, confirm the resulting record, and then request a download URL under the correct identity. Do not treat a pre-signed URL as a permanent public link.

For consent or sharing, separate the user's choice from the server's authoritative record. Show which person is acting, what scope is being granted, and how a grant can be reviewed or revoked. The server checks permissions and project configuration on every request.

## Focused integration guides

- [AI chat sessions](./integrations/ai-chat-sessions.md)
- [AI-assisted FHIR search](./integrations/ai-assisted-fhir-search.md)
- [Bots](./integrations/bots.md)
- [Questionnaire responses](./integrations/questionnaire-responses.md)
- [Ovok CMS and i18next](./cms/use-cms-with-i18next.md)

## Framework-independent use

The client methods can be called without React. In a React application, hooks expose request state and mutation actions; see [React integration](./react.mdx). Keep all signed-in operations scoped to the active user's client and project.

## Not a billing contract

The package does not currently expose billing APIs. Billing should be implemented against a documented platform contract when one exists, not inferred from nearby console workflows.
