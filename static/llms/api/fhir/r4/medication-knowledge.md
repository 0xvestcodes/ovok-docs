---
title: "MedicationKnowledge"
slug: /api/fhir/r4/medication-knowledge
sidebar_label: "MedicationKnowledge"
description: "Information about a medication that is used to support knowledge."
---

# MedicationKnowledge

Information about a medication that is used to support knowledge.

These interaction paths describe standard FHIR R4 patterns. Availability can depend on the API capabilities enabled for your Ovok project.

| **Interaction** | **Method** | **Path** |
| --- | --- | --- |
| Read | `GET` | `/fhir/R4/MedicationKnowledge/[id]` |
| Vread | `GET` | `/fhir/R4/MedicationKnowledge/[id]/_history/[vid]` |
| Update | `PUT` | `/fhir/R4/MedicationKnowledge/[id]` |
| Patch | `PATCH` | `/fhir/R4/MedicationKnowledge/[id]` |
| Delete | `DELETE` | `/fhir/R4/MedicationKnowledge/[id]` |
| Create | `POST` | `/fhir/R4/MedicationKnowledge` |
| Search | `GET` | `/fhir/R4/MedicationKnowledge` |
| History | `GET` | `/fhir/R4/MedicationKnowledge/[id]/_history` |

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
| <span id="element-code"></span>`code` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..1` | Code that identifies this medication |
| <span id="element-status"></span>`status` | [code](/fhir-elements/primitive/code) | `0..1` | active \| inactive \| entered-in-error |
| <span id="element-manufacturer"></span>`manufacturer` | [Reference](/fhir-elements/complex/reference) | `0..1` | Manufacturer of the item |
| <span id="element-dose-form"></span>`doseForm` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..1` | powder \| tablets \| capsule + |
| <span id="element-amount"></span>`amount` | [Quantity](/fhir-elements/complex/quantity) | `0..1` | Amount of drug in package |
| <span id="element-synonym"></span>`synonym` | [string](/fhir-elements/primitive/string) | `0..*` | Additional names for a medication |
| <span id="element-related-medication-knowledge"></span>`relatedMedicationKnowledge` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..*` | Associated or related medication information |
| <span id="element-associated-medication"></span>`associatedMedication` | [Reference](/fhir-elements/complex/reference) | `0..*` | A medication resource that is associated with this medication |
| <span id="element-product-type"></span>`productType` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..*` | Category of the medication or product |
| <span id="element-monograph"></span>`monograph` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..*` | Associated documentation about the medication |
| <span id="element-ingredient"></span>`ingredient` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..*` | Active or inactive ingredient |
| <span id="element-preparation-instruction"></span>`preparationInstruction` | [markdown](/fhir-elements/primitive/markdown) | `0..1` | The instructions for preparing the medication |
| <span id="element-intended-route"></span>`intendedRoute` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..*` | The intended or approved route of administration |
| <span id="element-cost"></span>`cost` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..*` | The pricing of the medication |
| <span id="element-monitoring-program"></span>`monitoringProgram` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..*` | Program under which a medication is reviewed |
| <span id="element-administration-guidelines"></span>`administrationGuidelines` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..*` | Guidelines for administration of the medication |
| <span id="element-medicine-classification"></span>`medicineClassification` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..*` | Categorization of the medication within a formulary or classification system |
| <span id="element-packaging"></span>`packaging` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..1` | Details about packaged medications |
| <span id="element-drug-characteristic"></span>`drugCharacteristic` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..*` | Specifies descriptive properties of the medicine |
| <span id="element-contraindication"></span>`contraindication` | [Reference](/fhir-elements/complex/reference) | `0..*` | Potential clinical issue with or between medication(s) |
| <span id="element-regulatory"></span>`regulatory` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..*` | Regulatory information about a medication |
| <span id="element-kinetics"></span>`kinetics` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..*` | The time course of drug absorption, distribution, metabolism and excretion of a medication from the body |

## Resource-specific search parameters

| **Parameter** | **Type** | **Description** |
| --- | --- | --- |
| `classification` | token | Specific category assigned to the medication |
| `classification-type` | token | The type of category for the medication (for example, therapeutic classification, therapeutic sub-classification) |
| `code` | token | Code that identifies this medication |
| `doseform` | token | powder \| tablets \| capsule + |
| `ingredient` | reference | Medication(s) or substance(s) contained in the medication |
| `ingredient-code` | token | Medication(s) or substance(s) contained in the medication |
| `manufacturer` | reference | Manufacturer of the item |
| `monitoring-program-name` | token | Name of the reviewing program |
| `monitoring-program-type` | token | Type of program under which the medication is monitored |
| `monograph` | reference | Associated documentation about the medication |
| `monograph-type` | token | The category of medication document |
| `source-cost` | token | The source or owner for the price information |
| `status` | token | active \| inactive \| entered-in-error |

## Reference

Official FHIR R4 spec: [MedicationKnowledge](https://hl7.org/fhir/R4/medicationknowledge.html).  
Maturity: Draft (FMM 0).
