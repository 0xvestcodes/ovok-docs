---
title: "SpecimenDefinition"
slug: /api/fhir/r4/specimen-definition
sidebar_label: "SpecimenDefinition"
description: "A kind of specimen with associated set of requirements."
---

# SpecimenDefinition

A kind of specimen with associated set of requirements.

These interaction paths describe standard FHIR R4 patterns. Availability can depend on the API capabilities enabled for your Ovok project.

| **Interaction** | **Method** | **Path** |
| --- | --- | --- |
| Read | `GET` | `/fhir/R4/SpecimenDefinition/[id]` |
| Vread | `GET` | `/fhir/R4/SpecimenDefinition/[id]/_history/[vid]` |
| Update | `PUT` | `/fhir/R4/SpecimenDefinition/[id]` |
| Patch | `PATCH` | `/fhir/R4/SpecimenDefinition/[id]` |
| Delete | `DELETE` | `/fhir/R4/SpecimenDefinition/[id]` |
| Create | `POST` | `/fhir/R4/SpecimenDefinition` |
| Search | `GET` | `/fhir/R4/SpecimenDefinition` |
| History | `GET` | `/fhir/R4/SpecimenDefinition/[id]/_history` |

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
| <span id="element-identifier"></span>`identifier` | [Identifier](/fhir-elements/complex/identifier) | `0..1` | Business identifier of a kind of specimen |
| <span id="element-type-collected"></span>`typeCollected` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..1` | Kind of material to collect |
| <span id="element-patient-preparation"></span>`patientPreparation` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..*` | Patient preparation for collection |
| <span id="element-time-aspect"></span>`timeAspect` | [string](/fhir-elements/primitive/string) | `0..1` | Time aspect for collection |
| <span id="element-collection"></span>`collection` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..*` | Specimen collection procedure |
| <span id="element-type-tested"></span>`typeTested` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..*` | Specimen in container intended for testing by lab |

## Resource-specific search parameters

| **Parameter** | **Type** | **Description** |
| --- | --- | --- |
| `container` | token | The type of specimen conditioned in container expected by the lab |
| `identifier` | token | The unique identifier associated with the specimen |
| `type` | token | The type of collected specimen |

## Reference

Official FHIR R4 spec: [SpecimenDefinition](https://hl7.org/fhir/R4/specimendefinition.html).  
Maturity: Draft (FMM 0).
