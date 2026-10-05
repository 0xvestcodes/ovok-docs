---
title: "Condition"
slug: /api/fhir/r4/condition
sidebar_label: "Condition"
description: "A clinical condition, problem, diagnosis, or other event, situation, issue, or clinical concept that has risen to a level of concern."
---

# Condition

A clinical condition, problem, diagnosis, or other event, situation, issue, or clinical concept that has risen to a level of concern.

These interaction paths describe standard FHIR R4 patterns. Availability can depend on the API capabilities enabled for your Ovok project.

| **Interaction** | **Method** | **Path** |
| --- | --- | --- |
| Read | `GET` | `/fhir/R4/Condition/[id]` |
| Vread | `GET` | `/fhir/R4/Condition/[id]/_history/[vid]` |
| Update | `PUT` | `/fhir/R4/Condition/[id]` |
| Patch | `PATCH` | `/fhir/R4/Condition/[id]` |
| Delete | `DELETE` | `/fhir/R4/Condition/[id]` |
| Create | `POST` | `/fhir/R4/Condition` |
| Search | `GET` | `/fhir/R4/Condition` |
| History | `GET` | `/fhir/R4/Condition/[id]/_history` |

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
| <span id="element-identifier"></span>`identifier` | [Identifier](/fhir-elements/complex/identifier) | `0..*` | External Ids for this condition |
| <span id="element-clinical-status"></span>`clinicalStatus` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..1` | active \| recurrence \| relapse \| inactive \| remission \| resolved |
| <span id="element-verification-status"></span>`verificationStatus` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..1` | unconfirmed \| provisional \| differential \| confirmed \| refuted \| entered-in-error |
| <span id="element-category"></span>`category` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..*` | problem-list-item \| encounter-diagnosis |
| <span id="element-severity"></span>`severity` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..1` | Subjective severity of condition |
| <span id="element-code"></span>`code` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..1` | Identification of the condition, problem or diagnosis |
| <span id="element-body-site"></span>`bodySite` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..*` | Anatomical location, if relevant |
| <span id="element-subject"></span>`subject` | [Reference](/fhir-elements/complex/reference) | `1..1` | Who has the condition? |
| <span id="element-encounter"></span>`encounter` | [Reference](/fhir-elements/complex/reference) | `0..1` | Encounter created as part of |
| <span id="element-onset-x"></span>`onset[x]` | [dateTime](/fhir-elements/primitive/date-time), [Age](/fhir-elements/complex/age), [Period](/fhir-elements/complex/period), [Range](/fhir-elements/complex/range), [string](/fhir-elements/primitive/string) | `0..1` | Estimated or actual date,  date-time, or age |
| <span id="element-abatement-x"></span>`abatement[x]` | [dateTime](/fhir-elements/primitive/date-time), [Age](/fhir-elements/complex/age), [Period](/fhir-elements/complex/period), [Range](/fhir-elements/complex/range), [string](/fhir-elements/primitive/string) | `0..1` | When in resolution/remission |
| <span id="element-recorded-date"></span>`recordedDate` | [dateTime](/fhir-elements/primitive/date-time) | `0..1` | Date record was first recorded |
| <span id="element-recorder"></span>`recorder` | [Reference](/fhir-elements/complex/reference) | `0..1` | Who recorded the condition |
| <span id="element-asserter"></span>`asserter` | [Reference](/fhir-elements/complex/reference) | `0..1` | Person who asserts this condition |
| <span id="element-stage"></span>`stage` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..*` | Stage/grade, usually assessed formally |
| <span id="element-evidence"></span>`evidence` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..*` | Supporting evidence |
| <span id="element-note"></span>`note` | [Annotation](/fhir-elements/complex/annotation) | `0..*` | Additional information about the Condition |

## Resource-specific search parameters

| **Parameter** | **Type** | **Description** |
| --- | --- | --- |
| `abatement-age` | quantity | Abatement as age or age range |
| `abatement-date` | date | Date-related abatements (dateTime and period) |
| `abatement-string` | string | Abatement as a string |
| `asserter` | reference | Person who asserts this condition |
| `body-site` | token | Anatomical location, if relevant |
| `category` | token | The category of the condition |
| `clinical-status` | token | The clinical status of the condition |
| `code` | token | Multiple Resources: AllergyIntolerance: Code that identifies the allergy or intolerance ; Condition: Code for the condition ; DeviceRequest: Code for what is being requested/ordered ; DiagnosticReport: The code for the report, as opposed to codes for the atomic results, which are the names on the observation resource referred to from the result ; FamilyMemberHistory: A search by a condition code ; List: What the purpose of this list is ; Medication: Returns medications for a specific code ; MedicationAdministration: Return administrations of this medication code ; MedicationDispense: Returns dispenses of this medicine code ; MedicationRequest: Return prescriptions of this medication code ; MedicationStatement: Return statements of this medication code ; Observation: The code of the observation type ; Procedure: A code to identify a  procedure ; ServiceRequest: What is being requested/ordered  |
| `encounter` | reference | Encounter created as part of |
| `evidence` | token | Manifestation/symptom |
| `evidence-detail` | reference | Supporting information found elsewhere |
| `identifier` | token | Multiple Resources: AllergyIntolerance: External ids for this item ; CarePlan: External Ids for this plan ; CareTeam: External Ids for this team ; Composition: Version-independent identifier for the Composition ; Condition: A unique identifier of the condition record ; Consent: Identifier for this record (external references) ; DetectedIssue: Unique id for the detected issue ; DeviceRequest: Business identifier for request/order ; DiagnosticReport: An identifier for the report ; DocumentManifest: Unique Identifier for the set of documents ; DocumentReference: Master Version Specific Identifier ; Encounter: Identifier(s) by which this encounter is known ; EpisodeOfCare: Business Identifier(s) relevant for this EpisodeOfCare ; FamilyMemberHistory: A search by a record identifier ; Goal: External Ids for this goal ; ImagingStudy: Identifiers for the Study, such as DICOM Study Instance UID and Accession number ; Immunization: Business identifier ; List: Business identifier ; MedicationAdministration: Return administrations with this external identifier ; MedicationDispense: Returns dispenses with this external identifier ; MedicationRequest: Return prescriptions with this external identifier ; MedicationStatement: Return statements with this external identifier ; NutritionOrder: Return nutrition orders with this external identifier ; Observation: The unique id for a particular observation ; Procedure: A unique identifier for a procedure ; RiskAssessment: Unique identifier for the assessment ; ServiceRequest: Identifiers assigned to this order ; SupplyDelivery: External identifier ; SupplyRequest: Business Identifier for SupplyRequest ; VisionPrescription: Return prescriptions with this external identifier  |
| `onset-age` | quantity | Onsets as age or age range |
| `onset-date` | date | Date related onsets (dateTime and Period) |
| `onset-info` | string | Onsets as a string |
| `patient` | reference | Multiple Resources: AllergyIntolerance: Who the sensitivity is for ; CarePlan: Who the care plan is for ; CareTeam: Who care team is for ; ClinicalImpression: Patient or group assessed ; Composition: Who and/or what the composition is about ; Condition: Who has the condition? ; Consent: Who the consent applies to ; DetectedIssue: Associated patient ; DeviceRequest: Individual the service is ordered for ; DeviceUseStatement: Search by subject - a patient ; DiagnosticReport: The subject of the report if a patient ; DocumentManifest: The subject of the set of documents ; DocumentReference: Who/what is the subject of the document ; Encounter: The patient or group present at the encounter ; EpisodeOfCare: The patient who is the focus of this episode of care ; FamilyMemberHistory: The identity of a subject to list family member history items for ; Flag: The identity of a subject to list flags for ; Goal: Who this goal is intended for ; ImagingStudy: Who the study is about ; Immunization: The patient for the vaccination record ; List: If all resources have the same subject ; MedicationAdministration: The identity of a patient to list administrations  for ; MedicationDispense: The identity of a patient to list dispenses  for ; MedicationRequest: Returns prescriptions for a specific patient ; MedicationStatement: Returns statements for a specific patient. ; NutritionOrder: The identity of the person who requires the diet, formula or nutritional supplement ; Observation: The subject that the observation is about (if patient) ; Procedure: Search by subject - a patient ; RiskAssessment: Who/what does assessment apply to? ; ServiceRequest: Search by subject - a patient ; SupplyDelivery: Patient for whom the item is supplied ; VisionPrescription: The identity of a patient to list dispenses for  |
| `recorded-date` | date | Date record was first recorded |
| `severity` | token | The severity of the condition |
| `stage` | token | Simple summary (disease specific) |
| `subject` | reference | Who has the condition? |
| `subject` | reference | Search by condition subject |
| `verification-status` | token | unconfirmed \| provisional \| differential \| confirmed \| refuted \| entered-in-error |

## Reference

Official FHIR R4 spec: [Condition](https://hl7.org/fhir/R4/condition.html).  
Maturity: Trial Use 3 (FMM 3).
