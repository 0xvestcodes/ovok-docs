---
title: "NutritionOrder"
slug: /api/fhir/r4/nutrition-order
sidebar_label: "NutritionOrder"
description: "A request to supply a diet, formula feeding (enteral) or oral nutritional supplement to a patient/resident."
---

# NutritionOrder

A request to supply a diet, formula feeding (enteral) or oral nutritional supplement to a patient/resident.

These interaction paths describe standard FHIR R4 patterns. Availability can depend on the API capabilities enabled for your Ovok project.

| **Interaction** | **Method** | **Path** |
| --- | --- | --- |
| Read | `GET` | `/fhir/R4/NutritionOrder/[id]` |
| Vread | `GET` | `/fhir/R4/NutritionOrder/[id]/_history/[vid]` |
| Update | `PUT` | `/fhir/R4/NutritionOrder/[id]` |
| Patch | `PATCH` | `/fhir/R4/NutritionOrder/[id]` |
| Delete | `DELETE` | `/fhir/R4/NutritionOrder/[id]` |
| Create | `POST` | `/fhir/R4/NutritionOrder` |
| Search | `GET` | `/fhir/R4/NutritionOrder` |
| History | `GET` | `/fhir/R4/NutritionOrder/[id]/_history` |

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
| <span id="element-identifier"></span>`identifier` | [Identifier](/fhir-elements/complex/identifier) | `0..*` | Identifiers assigned to this order |
| <span id="element-instantiates-canonical"></span>`instantiatesCanonical` | [canonical](/fhir-elements/primitive/canonical) | `0..*` | Instantiates FHIR protocol or definition |
| <span id="element-instantiates-uri"></span>`instantiatesUri` | [uri](/fhir-elements/primitive/uri) | `0..*` | Instantiates external protocol or definition |
| <span id="element-instantiates"></span>`instantiates` | [uri](/fhir-elements/primitive/uri) | `0..*` | Instantiates protocol or definition |
| <span id="element-status"></span>`status` | [code](/fhir-elements/primitive/code) | `1..1` | draft \| active \| on-hold \| revoked \| completed \| entered-in-error \| unknown |
| <span id="element-intent"></span>`intent` | [code](/fhir-elements/primitive/code) | `1..1` | proposal \| plan \| directive \| order \| original-order \| reflex-order \| filler-order \| instance-order \| option |
| <span id="element-patient"></span>`patient` | [Reference](/fhir-elements/complex/reference) | `1..1` | The person who requires the diet, formula or nutritional supplement |
| <span id="element-encounter"></span>`encounter` | [Reference](/fhir-elements/complex/reference) | `0..1` | The encounter associated with this nutrition order |
| <span id="element-date-time"></span>`dateTime` | [dateTime](/fhir-elements/primitive/date-time) | `1..1` | Date and time the nutrition order was requested |
| <span id="element-orderer"></span>`orderer` | [Reference](/fhir-elements/complex/reference) | `0..1` | Who ordered the diet, formula or nutritional supplement |
| <span id="element-allergy-intolerance"></span>`allergyIntolerance` | [Reference](/fhir-elements/complex/reference) | `0..*` | List of the patient's food and nutrition-related allergies and intolerances |
| <span id="element-food-preference-modifier"></span>`foodPreferenceModifier` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..*` | Order-specific modifier about the type of food that should be given |
| <span id="element-exclude-food-modifier"></span>`excludeFoodModifier` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..*` | Order-specific modifier about the type of food that should not be given |
| <span id="element-oral-diet"></span>`oralDiet` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..1` | Oral diet components |
| <span id="element-supplement"></span>`supplement` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..*` | Supplement components |
| <span id="element-enteral-formula"></span>`enteralFormula` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..1` | Enteral formula components |
| <span id="element-note"></span>`note` | [Annotation](/fhir-elements/complex/annotation) | `0..*` | Comments |

## Resource-specific search parameters

| **Parameter** | **Type** | **Description** |
| --- | --- | --- |
| `additive` | token | Type of module component to add to the feeding |
| `datetime` | date | Return nutrition orders requested on this date |
| `encounter` | reference | Multiple Resources: Composition: Context of the Composition ; DeviceRequest: Encounter during which request was created ; DiagnosticReport: The Encounter when the order was made ; DocumentReference: Context of the document  content ; Flag: Alert relevant during encounter ; List: Context in which list created ; NutritionOrder: Return nutrition orders with this encounter identifier ; Observation: Encounter related to the observation ; Procedure: Encounter created as part of ; RiskAssessment: Where was assessment performed? ; ServiceRequest: An encounter in which this request is made ; VisionPrescription: Return prescriptions with this encounter identifier  |
| `formula` | token | Type of enteral or infant formula |
| `identifier` | token | Multiple Resources: AllergyIntolerance: External ids for this item ; CarePlan: External Ids for this plan ; CareTeam: External Ids for this team ; Composition: Version-independent identifier for the Composition ; Condition: A unique identifier of the condition record ; Consent: Identifier for this record (external references) ; DetectedIssue: Unique id for the detected issue ; DeviceRequest: Business identifier for request/order ; DiagnosticReport: An identifier for the report ; DocumentManifest: Unique Identifier for the set of documents ; DocumentReference: Master Version Specific Identifier ; Encounter: Identifier(s) by which this encounter is known ; EpisodeOfCare: Business Identifier(s) relevant for this EpisodeOfCare ; FamilyMemberHistory: A search by a record identifier ; Goal: External Ids for this goal ; ImagingStudy: Identifiers for the Study, such as DICOM Study Instance UID and Accession number ; Immunization: Business identifier ; List: Business identifier ; MedicationAdministration: Return administrations with this external identifier ; MedicationDispense: Returns dispenses with this external identifier ; MedicationRequest: Return prescriptions with this external identifier ; MedicationStatement: Return statements with this external identifier ; NutritionOrder: Return nutrition orders with this external identifier ; Observation: The unique id for a particular observation ; Procedure: A unique identifier for a procedure ; RiskAssessment: Unique identifier for the assessment ; ServiceRequest: Identifiers assigned to this order ; SupplyDelivery: External identifier ; SupplyRequest: Business Identifier for SupplyRequest ; VisionPrescription: Return prescriptions with this external identifier  |
| `instantiates-canonical` | reference | Instantiates FHIR protocol or definition |
| `instantiates-uri` | uri | Instantiates external protocol or definition |
| `oraldiet` | token | Type of diet that can be consumed orally (i.e., take via the mouth). |
| `patient` | reference | Multiple Resources: AllergyIntolerance: Who the sensitivity is for ; CarePlan: Who the care plan is for ; CareTeam: Who care team is for ; ClinicalImpression: Patient or group assessed ; Composition: Who and/or what the composition is about ; Condition: Who has the condition? ; Consent: Who the consent applies to ; DetectedIssue: Associated patient ; DeviceRequest: Individual the service is ordered for ; DeviceUseStatement: Search by subject - a patient ; DiagnosticReport: The subject of the report if a patient ; DocumentManifest: The subject of the set of documents ; DocumentReference: Who/what is the subject of the document ; Encounter: The patient or group present at the encounter ; EpisodeOfCare: The patient who is the focus of this episode of care ; FamilyMemberHistory: The identity of a subject to list family member history items for ; Flag: The identity of a subject to list flags for ; Goal: Who this goal is intended for ; ImagingStudy: Who the study is about ; Immunization: The patient for the vaccination record ; List: If all resources have the same subject ; MedicationAdministration: The identity of a patient to list administrations  for ; MedicationDispense: The identity of a patient to list dispenses  for ; MedicationRequest: Returns prescriptions for a specific patient ; MedicationStatement: Returns statements for a specific patient. ; NutritionOrder: The identity of the person who requires the diet, formula or nutritional supplement ; Observation: The subject that the observation is about (if patient) ; Procedure: Search by subject - a patient ; RiskAssessment: Who/what does assessment apply to? ; ServiceRequest: Search by subject - a patient ; SupplyDelivery: Patient for whom the item is supplied ; VisionPrescription: The identity of a patient to list dispenses for  |
| `provider` | reference | The identity of the provider who placed the nutrition order |
| `status` | token | Status of the nutrition order. |
| `supplement` | token | Type of supplement product requested |

## Reference

Official FHIR R4 spec: [NutritionOrder](https://hl7.org/fhir/R4/nutritionorder.html).  
Maturity: Trial Use 2 (FMM 2).
