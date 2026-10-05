---
title: "Consent"
slug: /api/fhir/r4/consent
sidebar_label: "Consent"
description: "A record of a healthcare consumer’s choices, which permits or denies identified recipient(s) or recipient role(s) to perform one or more actions within a given policy context, for specific purposes and periods of time."
---

# Consent

A record of a healthcare consumer’s choices, which permits or denies identified recipient(s) or recipient role(s) to perform one or more actions within a given policy context, for specific purposes and periods of time.

These interaction paths describe standard FHIR R4 patterns. Availability can depend on the API capabilities enabled for your Ovok project.

| **Interaction** | **Method** | **Path** |
| --- | --- | --- |
| Read | `GET` | `/fhir/R4/Consent/[id]` |
| Vread | `GET` | `/fhir/R4/Consent/[id]/_history/[vid]` |
| Update | `PUT` | `/fhir/R4/Consent/[id]` |
| Patch | `PATCH` | `/fhir/R4/Consent/[id]` |
| Delete | `DELETE` | `/fhir/R4/Consent/[id]` |
| Create | `POST` | `/fhir/R4/Consent` |
| Search | `GET` | `/fhir/R4/Consent` |
| History | `GET` | `/fhir/R4/Consent/[id]/_history` |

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
| <span id="element-identifier"></span>`identifier` | [Identifier](/fhir-elements/complex/identifier) | `0..*` | Identifier for this record (external references) |
| <span id="element-status"></span>`status` | [code](/fhir-elements/primitive/code) | `1..1` | draft \| proposed \| active \| rejected \| inactive \| entered-in-error |
| <span id="element-scope"></span>`scope` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `1..1` | Which of the four areas this resource covers (extensible) |
| <span id="element-category"></span>`category` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `1..*` | Classification of the consent statement - for indexing/retrieval |
| <span id="element-patient"></span>`patient` | [Reference](/fhir-elements/complex/reference) | `0..1` | Who the consent applies to |
| <span id="element-date-time"></span>`dateTime` | [dateTime](/fhir-elements/primitive/date-time) | `0..1` | When this Consent was created or indexed |
| <span id="element-performer"></span>`performer` | [Reference](/fhir-elements/complex/reference) | `0..*` | Who is agreeing to the policy and rules |
| <span id="element-organization"></span>`organization` | [Reference](/fhir-elements/complex/reference) | `0..*` | Custodian of the consent |
| <span id="element-source-x"></span>`source[x]` | [Attachment](/fhir-elements/complex/attachment), [Reference](/fhir-elements/complex/reference) | `0..1` | Source from which this consent is taken |
| <span id="element-policy"></span>`policy` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..*` | Policies covered by this consent |
| <span id="element-policy-rule"></span>`policyRule` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..1` | Regulation that this consents to |
| <span id="element-verification"></span>`verification` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..*` | Consent Verified by patient or family |
| <span id="element-provision"></span>`provision` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..1` | Constraints to the base Consent.policyRule |

## Resource-specific search parameters

| **Parameter** | **Type** | **Description** |
| --- | --- | --- |
| `action` | token | Actions controlled by this rule |
| `actor` | reference | Resource for the actor (or group, by role) |
| `category` | token | Classification of the consent statement - for indexing/retrieval |
| `consentor` | reference | Who is agreeing to the policy and rules |
| `data` | reference | The actual data reference |
| `date` | date | Multiple Resources: AllergyIntolerance: Date first version of the resource instance was recorded ; CarePlan: Time period plan covers ; CareTeam: Time period team covers ; ClinicalImpression: When the assessment was documented ; Composition: Composition editing time ; Consent: When this Consent was created or indexed ; DiagnosticReport: The clinically relevant time of the report ; Encounter: A date within the period the Encounter lasted ; EpisodeOfCare: The provided date search value falls within the episode of care's period ; FamilyMemberHistory: When history was recorded or last updated ; Flag: Time period when flag is active ; Immunization: Vaccination  (non)-Administration Date ; List: When the list was prepared ; Observation: Obtained date/time. If the obtained element is a period, a date that falls in the period ; Procedure: When the procedure was performed ; RiskAssessment: When was assessment made? ; SupplyRequest: When the request was made  |
| `identifier` | token | Multiple Resources: AllergyIntolerance: External ids for this item ; CarePlan: External Ids for this plan ; CareTeam: External Ids for this team ; Composition: Version-independent identifier for the Composition ; Condition: A unique identifier of the condition record ; Consent: Identifier for this record (external references) ; DetectedIssue: Unique id for the detected issue ; DeviceRequest: Business identifier for request/order ; DiagnosticReport: An identifier for the report ; DocumentManifest: Unique Identifier for the set of documents ; DocumentReference: Master Version Specific Identifier ; Encounter: Identifier(s) by which this encounter is known ; EpisodeOfCare: Business Identifier(s) relevant for this EpisodeOfCare ; FamilyMemberHistory: A search by a record identifier ; Goal: External Ids for this goal ; ImagingStudy: Identifiers for the Study, such as DICOM Study Instance UID and Accession number ; Immunization: Business identifier ; List: Business identifier ; MedicationAdministration: Return administrations with this external identifier ; MedicationDispense: Returns dispenses with this external identifier ; MedicationRequest: Return prescriptions with this external identifier ; MedicationStatement: Return statements with this external identifier ; NutritionOrder: Return nutrition orders with this external identifier ; Observation: The unique id for a particular observation ; Procedure: A unique identifier for a procedure ; RiskAssessment: Unique identifier for the assessment ; ServiceRequest: Identifiers assigned to this order ; SupplyDelivery: External identifier ; SupplyRequest: Business Identifier for SupplyRequest ; VisionPrescription: Return prescriptions with this external identifier  |
| `organization` | reference | Custodian of the consent |
| `patient` | reference | Multiple Resources: AllergyIntolerance: Who the sensitivity is for ; CarePlan: Who the care plan is for ; CareTeam: Who care team is for ; ClinicalImpression: Patient or group assessed ; Composition: Who and/or what the composition is about ; Condition: Who has the condition? ; Consent: Who the consent applies to ; DetectedIssue: Associated patient ; DeviceRequest: Individual the service is ordered for ; DeviceUseStatement: Search by subject - a patient ; DiagnosticReport: The subject of the report if a patient ; DocumentManifest: The subject of the set of documents ; DocumentReference: Who/what is the subject of the document ; Encounter: The patient or group present at the encounter ; EpisodeOfCare: The patient who is the focus of this episode of care ; FamilyMemberHistory: The identity of a subject to list family member history items for ; Flag: The identity of a subject to list flags for ; Goal: Who this goal is intended for ; ImagingStudy: Who the study is about ; Immunization: The patient for the vaccination record ; List: If all resources have the same subject ; MedicationAdministration: The identity of a patient to list administrations  for ; MedicationDispense: The identity of a patient to list dispenses  for ; MedicationRequest: Returns prescriptions for a specific patient ; MedicationStatement: Returns statements for a specific patient. ; NutritionOrder: The identity of the person who requires the diet, formula or nutritional supplement ; Observation: The subject that the observation is about (if patient) ; Procedure: Search by subject - a patient ; RiskAssessment: Who/what does assessment apply to? ; ServiceRequest: Search by subject - a patient ; SupplyDelivery: Patient for whom the item is supplied ; VisionPrescription: The identity of a patient to list dispenses for  |
| `period` | date | Timeframe for this rule |
| `purpose` | token | Context of activities covered by this rule |
| `scope` | token | Which of the four areas this resource covers (extensible) |
| `security-label` | token | Security Labels that define affected resources |
| `source-reference` | reference | Search by reference to a Consent, DocumentReference, Contract  or QuestionnaireResponse |
| `status` | token | draft \| proposed \| active \| rejected \| inactive \| entered-in-error |

## Reference

Official FHIR R4 spec: [Consent](https://hl7.org/fhir/R4/consent.html).  
Maturity: Trial Use 2 (FMM 2).
