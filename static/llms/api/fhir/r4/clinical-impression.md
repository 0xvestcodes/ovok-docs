---
title: "ClinicalImpression"
slug: /api/fhir/r4/clinical-impression
sidebar_label: "ClinicalImpression"
description: "A record of a clinical assessment performed to determine what problem(s) may affect the patient and before planning the treatments or management strategies that are best to manage a patient's condition. Assessments are often 1:1 with a clinical consu"
---

# ClinicalImpression

A record of a clinical assessment performed to determine what problem(s) may affect the patient and before planning the treatments or management strategies that are best to manage a patient's condition. Assessments are often 1:1 with a clinical consultation / encounter, but this varies greatly depending on the clinical workflow. This resource is called "ClinicalImpression" rather than "ClinicalAssessment" to avoid confusion with the recording of assessment tools such as Apgar score.

These interaction paths describe standard FHIR R4 patterns. Availability can depend on the API capabilities enabled for your Ovok project.

| **Interaction** | **Method** | **Path** |
| --- | --- | --- |
| Read | `GET` | `/fhir/R4/ClinicalImpression/[id]` |
| Vread | `GET` | `/fhir/R4/ClinicalImpression/[id]/_history/[vid]` |
| Update | `PUT` | `/fhir/R4/ClinicalImpression/[id]` |
| Patch | `PATCH` | `/fhir/R4/ClinicalImpression/[id]` |
| Delete | `DELETE` | `/fhir/R4/ClinicalImpression/[id]` |
| Create | `POST` | `/fhir/R4/ClinicalImpression` |
| Search | `GET` | `/fhir/R4/ClinicalImpression` |
| History | `GET` | `/fhir/R4/ClinicalImpression/[id]/_history` |

## Top-level elements

| **Element** | **Type** | **Cardinality** | **Description** |
| --- | --- | --- | --- |
| <span id="element-id"></span>`id` | [string](/fhir-elements/primitive/string) | `0..1` | Logical id of this artifact |
| <span id="element-meta"></span>`meta` | [Meta](/fhir-elements/complex/meta) | `0..1` | Metadata about the resource |
| <span id="element-implicit-rules"></span>`implicitRules` | [uri](/fhir-elements/primitive/uri) | `0..1` | A set of rules under which this content was created |
| <span id="element-language"></span>`language` | [code](/fhir-elements/primitive/code) | `0..1` | Language of the resource content |
| <span id="element-text"></span>`text` | [Narrative](/fhir-elements/complex/narrative) | `0..1` | Text summary of the resource, for human interpretation |
| <span id="element-contained"></span>`contained` | [Resource](/fhir-elements/foundation/resource) | `0..*` | Contained, inline Resources |
| <span id="element-extension"></span>`extension` | [Extension](/fhir-elements/complex/extension) | `0..*` | Additional content defined by implementations |
| <span id="element-modifier-extension"></span>`modifierExtension` | [Extension](/fhir-elements/complex/extension) | `0..*` | Extensions that cannot be ignored |
| <span id="element-identifier"></span>`identifier` | [Identifier](/fhir-elements/complex/identifier) | `0..*` | Business identifier |
| <span id="element-status"></span>`status` | [code](/fhir-elements/primitive/code) | `1..1` | in-progress \| completed \| entered-in-error |
| <span id="element-status-reason"></span>`statusReason` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..1` | Reason for current status |
| <span id="element-code"></span>`code` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..1` | Kind of assessment performed |
| <span id="element-description"></span>`description` | [string](/fhir-elements/primitive/string) | `0..1` | Why/how the assessment was performed |
| <span id="element-subject"></span>`subject` | [Reference](/fhir-elements/complex/reference) | `1..1` | Patient or group assessed |
| <span id="element-encounter"></span>`encounter` | [Reference](/fhir-elements/complex/reference) | `0..1` | Encounter created as part of |
| <span id="element-effective-x"></span>`effective[x]` | [dateTime](/fhir-elements/primitive/date-time), [Period](/fhir-elements/complex/period) | `0..1` | Time of assessment |
| <span id="element-date"></span>`date` | [dateTime](/fhir-elements/primitive/date-time) | `0..1` | When the assessment was documented |
| <span id="element-assessor"></span>`assessor` | [Reference](/fhir-elements/complex/reference) | `0..1` | The clinician performing the assessment |
| <span id="element-previous"></span>`previous` | [Reference](/fhir-elements/complex/reference) | `0..1` | Reference to last assessment |
| <span id="element-problem"></span>`problem` | [Reference](/fhir-elements/complex/reference) | `0..*` | Relevant impressions of patient state |
| <span id="element-investigation"></span>`investigation` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..*` | One or more sets of investigations (signs, symptoms, etc.) |
| <span id="element-protocol"></span>`protocol` | [uri](/fhir-elements/primitive/uri) | `0..*` | Clinical Protocol followed |
| <span id="element-summary"></span>`summary` | [string](/fhir-elements/primitive/string) | `0..1` | Summary of the assessment |
| <span id="element-finding"></span>`finding` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..*` | Possible or likely findings and diagnoses |
| <span id="element-prognosis-codeable-concept"></span>`prognosisCodeableConcept` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..*` | Estimate of likely outcome |
| <span id="element-prognosis-reference"></span>`prognosisReference` | [Reference](/fhir-elements/complex/reference) | `0..*` | RiskAssessment expressing likely outcome |
| <span id="element-supporting-info"></span>`supportingInfo` | [Reference](/fhir-elements/complex/reference) | `0..*` | Information supporting the clinical impression |
| <span id="element-note"></span>`note` | [Annotation](/fhir-elements/complex/annotation) | `0..*` | Comments made about the ClinicalImpression |

## Resource-specific search parameters

| **Parameter** | **Type** | **Description** |
| --- | --- | --- |
| `assessor` | reference | The clinician performing the assessment |
| `date` | date | Multiple Resources: AllergyIntolerance: Date first version of the resource instance was recorded ; CarePlan: Time period plan covers ; CareTeam: Time period team covers ; ClinicalImpression: When the assessment was documented ; Composition: Composition editing time ; Consent: When this Consent was created or indexed ; DiagnosticReport: The clinically relevant time of the report ; Encounter: A date within the period the Encounter lasted ; EpisodeOfCare: The provided date search value falls within the episode of care's period ; FamilyMemberHistory: When history was recorded or last updated ; Flag: Time period when flag is active ; Immunization: Vaccination  (non)-Administration Date ; List: When the list was prepared ; Observation: Obtained date/time. If the obtained element is a period, a date that falls in the period ; Procedure: When the procedure was performed ; RiskAssessment: When was assessment made? ; SupplyRequest: When the request was made  |
| `encounter` | reference | Encounter created as part of |
| `finding-code` | token | What was found |
| `finding-ref` | reference | What was found |
| `identifier` | token | Business identifier |
| `investigation` | reference | Record of a specific investigation |
| `patient` | reference | Multiple Resources: AllergyIntolerance: Who the sensitivity is for ; CarePlan: Who the care plan is for ; CareTeam: Who care team is for ; ClinicalImpression: Patient or group assessed ; Composition: Who and/or what the composition is about ; Condition: Who has the condition? ; Consent: Who the consent applies to ; DetectedIssue: Associated patient ; DeviceRequest: Individual the service is ordered for ; DeviceUseStatement: Search by subject - a patient ; DiagnosticReport: The subject of the report if a patient ; DocumentManifest: The subject of the set of documents ; DocumentReference: Who/what is the subject of the document ; Encounter: The patient or group present at the encounter ; EpisodeOfCare: The patient who is the focus of this episode of care ; FamilyMemberHistory: The identity of a subject to list family member history items for ; Flag: The identity of a subject to list flags for ; Goal: Who this goal is intended for ; ImagingStudy: Who the study is about ; Immunization: The patient for the vaccination record ; List: If all resources have the same subject ; MedicationAdministration: The identity of a patient to list administrations  for ; MedicationDispense: The identity of a patient to list dispenses  for ; MedicationRequest: Returns prescriptions for a specific patient ; MedicationStatement: Returns statements for a specific patient. ; NutritionOrder: The identity of the person who requires the diet, formula or nutritional supplement ; Observation: The subject that the observation is about (if patient) ; Procedure: Search by subject - a patient ; RiskAssessment: Who/what does assessment apply to? ; ServiceRequest: Search by subject - a patient ; SupplyDelivery: Patient for whom the item is supplied ; VisionPrescription: The identity of a patient to list dispenses for  |
| `previous` | reference | Reference to last assessment |
| `problem` | reference | Relevant impressions of patient state |
| `status` | token | in-progress \| completed \| entered-in-error |
| `subject` | reference | Patient or group assessed |
| `supporting-info` | reference | Information supporting the clinical impression |

## Reference

Official FHIR R4 spec: [ClinicalImpression](https://hl7.org/fhir/R4/clinicalimpression.html).  
Maturity: Draft (FMM 0).
