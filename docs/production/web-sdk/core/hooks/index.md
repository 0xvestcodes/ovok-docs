---
title: React hook guides
description: Detailed guides for all exported React hooks in @ovok/core.
---

# React hook guides

Each guide covers one hook: what it reads or changes, its arguments and result state, request behavior, and a typed React example.

Data hooks use the client provided by `OvokProvider`. Keep them in client-side components. The generated API reference linked from each guide documents the exact public types.

Notification hooks coordinate refreshes only among hooks using the same `OvokClient` instance. A successful note mutation does not refresh hooks under a different client, even if both clients use the same server and project. Share one client instance when those views should stay in sync, or call the other hook's `reload()` explicitly.

## Hook guides

### Accounts and authentication

- [useAcceptInvite](use-accept-invite.md) — Accepts a pending invitation using the complete acceptance payload collected by your invite flow.
- [useChangeHistory](use-change-history.md) — Reads a page of account change-history entries using the supplied query.
- [useInvitePatient](use-invite-patient.md) — Sends an invitation for a patient using the shared typed invite payload.
- [useInvitePractitioner](use-invite-practitioner.md) — Sends an invitation for a practitioner using the shared typed invite payload.
- [useLegalConsent](use-legal-consent.md) — Loads legal-consent status for the authenticated account.
- [useMedicalConsent](use-medical-consent.md) — Loads medical-consent status for the authenticated account.
- [useRepushUnconfirmedLimits](use-repush-unconfirmed-limits.md) — Requests another delivery attempt for limits that remain unconfirmed.
- [useSetLegalConsent](use-set-legal-consent.md) — Updates legal-consent acceptance for the authenticated account.
- [useSetMedicalConsent](use-set-medical-consent.md) — Updates medical-consent acceptance for the authenticated account.
- [useUnconfirmedLimits](use-unconfirmed-limits.md) — Loads signal limits that have not been confirmed.

### Signals and thresholds

- [useAcknowledgeSignalsAlert](use-acknowledge-signals-alert.md) — Acknowledges a Signals episode or a raw alert, selected when the hook is created.
- [useEnableSignalsForPatient](use-enable-signals-for-patient.md) — Enables Signals for one patient.
- [useRemoveSignalsThreshold](use-remove-signals-threshold.md) — Removes one Signals threshold for a patient and code.
- [useSetSignalsThreshold](use-set-signals-threshold.md) — Creates or updates a Signals threshold for a patient and code.
- [useSignalsAlert](use-signals-alert.md) — Loads one Signals episode or one raw alert by ID.
- [useSignalsAlerts](use-signals-alerts.md) — Loads a cursor-paginated feed of Signals episodes or raw alerts.
- [useSignalsSettings](use-signals-settings.md) — Loads the current project Signals settings.
- [useSignalsThresholds](use-signals-thresholds.md) — Loads Signals thresholds for one patient.
- [useUpdateSignalsSettings](use-update-signals-settings.md) — Applies a Signals settings patch with an optional reason.

### Project and API access

- [useAdministeredProjects](use-administered-projects.md) — Loads a paginated list of projects the current client can administer.
- [useCapabilityStatement](use-capability-statement.md) — Fetches the FHIR CapabilityStatement for the selected FHIR release.
- [useProjectFeatures](use-project-features.md) — Loads feature availability for the configured project.
- [useProjectSettings](use-project-settings.md) — Loads settings for the configured project.
- [usePublicApiEndpoints](use-public-api-endpoints.md) — Lists public API endpoints for a selected FHIR release.

### Core and request state

- [useClient](use-client.md) — Returns the OvokClient instance provided by the nearest OvokProvider.
- [useOvokMutation](use-ovok-mutation.md) — Wraps a typed OvokClient operation as an explicit stateful mutation.
- [useOvokRequest](use-ovok-request.md) — Wraps an asynchronous loader with data, loading, error, and manual reload state.

### CMS and localization

- [useCmsDocument](use-cms-document.md) — Loads one published CMS document from a collection by slug.
- [useCmsDocuments](use-cms-documents.md) — Loads one page of published documents from a CMS collection.
- [useI18nextDocument](use-i18next-document.md) — Loads the i18next document for one language.
- [useLegalPage](use-legal-page.md) — Loads one document from the legal-pages CMS collection.
- [useLocales](use-locales.md) — Loads locale configuration available to the current project.
- [useLocalizations](use-localizations.md) — Lists localization resources for one language.
- [useReleaseNotes](use-release-notes.md) — Loads one page from the release-notes CMS collection.
- [useTranslations](use-translations.md) — Loads the translations CMS collection as a locale-specific translation tree.
- [useUpdateI18nextDocument](use-update-i18next-document.md) — Replaces the i18next translation document for one language.
- [useUpdateLocalization](use-update-localization.md) — Updates one localization resource identified by language and key.
- [useUpdateProjectTextSetting](use-update-project-text-setting.md) — Updates one project text setting by key.

### Content and video

- [useConsentSignature](use-consent-signature.md) — Requests a consent-signature response for one consent record.
- [useContent](use-content.md) — Searches project content for a content type and language.
- [useCreateVideoCallAppointment](use-create-video-call-appointment.md) — Creates a video-call appointment from the appointment input.
- [useCreateVideoCallUserAccess](use-create-video-call-user-access.md) — Requests user access for a video-call appointment.
- [useDocuments](use-documents.md) — Searches available document records using a typed document query.
- [useEmailTemplates](use-email-templates.md) — Loads email-template metadata available to the configured client.
- [useVideoCallAccess](use-video-call-access.md) — Loads the access permission for one video-call appointment.
- [useVideoCallAppointments](use-video-call-appointments.md) — Lists video-call appointments using the typed appointment query.

### Notifications

- [useCreateNotificationNote](use-create-notification-note.md) — Creates a notification note from a typed note body.
- [useCreateSignalsAlertNote](use-create-signals-alert-note.md) — Adds a note to a Signals alert episode.
- [useCreateSignalsRawAlertNote](use-create-signals-raw-alert-note.md) — Adds a note to one raw Signals alert.
- [useDeleteNotificationNote](use-delete-notification-note.md) — Deletes a notification note by its note ID.
- [useDeleteSignalsNote](use-delete-signals-note.md) — Deletes a Signals note by its note ID.
- [useNotificationNotes](use-notification-notes.md) — Lists notes for a notification target kind and target ID.
- [useRecentAlarms](use-recent-alarms.md) — Loads a recent alarm summary, optionally bounded by count.
- [useRecentOutOfBed](use-recent-out-of-bed.md) — Loads a recent out-of-bed summary, optionally bounded by count.
- [useRecentSlimNotifications](use-recent-slim-notifications.md) — Loads a recent Slim notification summary, optionally bounded by count.
- [useSignalsAlertNotes](use-signals-alert-notes.md) — Lists notes attached to one Signals alert episode.
- [useSignalsRawAlertNotes](use-signals-raw-alert-notes.md) — Lists notes attached to one individual raw Signals alert.
- [useSlimAlarms](use-slim-alarms.md) — Lists alarms using the typed Slim alarm query.
- [useSlimMedicalNotifications](use-slim-medical-notifications.md) — Loads every page of medical notifications and combines the items.
- [useSlimNotifications](use-slim-notifications.md) — Loads the legacy mixed Slim notification feed.
- [useSlimOutOfBedNotifications](use-slim-out-of-bed-notifications.md) — Loads the out-of-bed feed with typed filters.
- [useUpdateNotificationNote](use-update-notification-note.md) — Updates a notification note by ID using a typed patch body.
- [useUpdateSignalsNote](use-update-signals-note.md) — Updates a Signals note by ID using a typed patch body.

### Patient sharing

- [useCreatePatientSharingInvite](use-create-patient-sharing-invite.md) — Creates a patient-sharing invitation from a typed invite request.
- [usePatientSharingSettings](use-patient-sharing-settings.md) — Loads the current patient-sharing settings.
- [usePatientSharing](use-patient-sharing.md) — Lists active patient-sharing relationships for the current account.
- [useRedeemPatientSharingInvite](use-redeem-patient-sharing-invite.md) — Redeems a patient-sharing invite and returns the resulting share.
- [useRevokePatientSharing](use-revoke-patient-sharing.md) — Revokes a patient-sharing relationship by consent ID.
- [useUpdatePatientSharingSettings](use-update-patient-sharing-settings.md) — Updates patient-sharing settings and returns the saved settings.

### Patient data and questionnaires

- [useCurrentPatientProfile](use-current-patient-profile.md) — Loads the patient profile associated with the configured client context.
- [useExtractQuestionnaireObservations](use-extract-questionnaire-observations.md) — Runs the extraction operation for a saved QuestionnaireResponse.
- [usePatientAppointments](use-patient-appointments.md) — Lists patient appointments using the scheduling query.
- [usePatientCarePlans](use-patient-care-plans.md) — Lists care plans in the current patient context.
- [usePatientDashboard](use-patient-dashboard.md) — Loads the patient dashboard summary for the supplied dashboard query.
- [usePatientDeviceTelemetryHistory](use-patient-device-telemetry-history.md) — Loads historical telemetry observations for one device.
- [usePatientDeviceTelemetry](use-patient-device-telemetry.md) — Loads the current telemetry observation bundle for one device.
- [usePatientDevices](use-patient-devices.md) — Lists devices associated with the current patient context.
- [usePatientLatestObservations](use-patient-latest-observations.md) — Loads the latest patient Observation bundle for the selected query.
- [usePatientMeasurementHistory](use-patient-measurement-history.md) — Lists typed measurement history for the patient context.
- [usePatientMeasurement](use-patient-measurement.md) — Loads one patient measurement by ID.
- [usePatientNotifications](use-patient-notifications.md) — Lists notification records visible in the patient context.
- [usePatientQuestionnaireResponses](use-patient-questionnaire-responses.md) — Lists QuestionnaireResponse records for the patient context.
- [usePatientQuestionnaires](use-patient-questionnaires.md) — Lists questionnaires available in the patient context.
- [usePatientSchedules](use-patient-schedules.md) — Lists patient schedules using the scheduling query.
- [usePatientSlots](use-patient-slots.md) — Lists appointment slots using the patient scheduling query.
- [usePopulateQuestionnaire](use-populate-questionnaire.md) — Runs the FHIR Questionnaire populate operation for one questionnaire.
- [useSubmitQuestionnaireResponse](use-submit-questionnaire-response.md) — Submits a QuestionnaireResponse with optional generated Observation resources.

### Measurements and health data

- [useEcgRecording](use-ecg-recording.md) — Loads and maps ECG observations into an ECG recording.
- [useObservations](use-observations.md) — Searches Observation resources and maps supported categories to typed measurements.
- [useSaveMeasurement](use-save-measurement.md) — Saves a typed measurement through the configured client.
- [useUrineTests](use-urine-tests.md) — Loads urine-analysis observations and maps them to typed urine measurements.

### Remote monitoring

- [useSlimDeviceTelemetry](use-slim-device-telemetry.md) — Loads the Slim telemetry summary for one device.
- [useSlimDevices](use-slim-devices.md) — Lists devices through the Slim device-list endpoint.
- [useSlimPatientThresholdV2](use-slim-patient-threshold-v2.md) — Loads one patient's Slim threshold configuration.
- [useSlimPatients](use-slim-patients.md) — Lists patients through the Slim patient-list endpoint.
- [useSlimThresholdV2](use-slim-threshold-v2.md) — Loads project-level Slim thresholds.
- [useUpdateSlimPatientThresholdV2](use-update-slim-patient-threshold-v2.md) — Updates one patient's Slim threshold configuration and reads the saved value again.
- [useUpdateSlimThresholdV2](use-update-slim-threshold-v2.md) — Updates project-level Slim thresholds.
