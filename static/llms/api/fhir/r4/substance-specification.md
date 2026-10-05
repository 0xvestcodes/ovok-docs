---
title: "SubstanceSpecification"
slug: /api/fhir/r4/substance-specification
sidebar_label: "SubstanceSpecification"
description: "The detailed description of a substance, typically at a level beyond what is used for prescribing."
---

# SubstanceSpecification

The detailed description of a substance, typically at a level beyond what is used for prescribing.

These interaction paths describe standard FHIR R4 patterns. Availability can depend on the API capabilities enabled for your Ovok project.

| **Interaction** | **Method** | **Path** |
| --- | --- | --- |
| Read | `GET` | `/fhir/R4/SubstanceSpecification/[id]` |
| Vread | `GET` | `/fhir/R4/SubstanceSpecification/[id]/_history/[vid]` |
| Update | `PUT` | `/fhir/R4/SubstanceSpecification/[id]` |
| Patch | `PATCH` | `/fhir/R4/SubstanceSpecification/[id]` |
| Delete | `DELETE` | `/fhir/R4/SubstanceSpecification/[id]` |
| Create | `POST` | `/fhir/R4/SubstanceSpecification` |
| Search | `GET` | `/fhir/R4/SubstanceSpecification` |
| History | `GET` | `/fhir/R4/SubstanceSpecification/[id]/_history` |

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
| <span id="element-identifier"></span>`identifier` | [Identifier](/fhir-elements/complex/identifier) | `0..1` | Identifier by which this substance is known |
| <span id="element-type"></span>`type` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..1` | High level categorization, e.g. polymer or nucleic acid |
| <span id="element-status"></span>`status` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..1` | Status of substance within the catalogue e.g. approved |
| <span id="element-domain"></span>`domain` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..1` | If the substance applies to only human or veterinary use |
| <span id="element-description"></span>`description` | [string](/fhir-elements/primitive/string) | `0..1` | Textual description of the substance |
| <span id="element-source"></span>`source` | [Reference](/fhir-elements/complex/reference) | `0..*` | Supporting literature |
| <span id="element-comment"></span>`comment` | [string](/fhir-elements/primitive/string) | `0..1` | Textual comment about this record of a substance |
| <span id="element-moiety"></span>`moiety` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..*` | Moiety, for structural modifications |
| <span id="element-property"></span>`property` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..*` | General specifications for this substance, including how it is related to other substances |
| <span id="element-reference-information"></span>`referenceInformation` | [Reference](/fhir-elements/complex/reference) | `0..1` | General information detailing this substance |
| <span id="element-structure"></span>`structure` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..1` | Structural information |
| <span id="element-code"></span>`code` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..*` | Codes associated with the substance |
| <span id="element-name"></span>`name` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..*` | Names applicable to this substance |
| <span id="element-molecular-weight"></span>`molecularWeight` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..*` | The molecular weight or weight range (for proteins, polymers or nucleic acids) |
| <span id="element-relationship"></span>`relationship` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..*` | A link between this substance and another, with details of the relationship |
| <span id="element-nucleic-acid"></span>`nucleicAcid` | [Reference](/fhir-elements/complex/reference) | `0..1` | Data items specific to nucleic acids |
| <span id="element-polymer"></span>`polymer` | [Reference](/fhir-elements/complex/reference) | `0..1` | Data items specific to polymers |
| <span id="element-protein"></span>`protein` | [Reference](/fhir-elements/complex/reference) | `0..1` | Data items specific to proteins |
| <span id="element-source-material"></span>`sourceMaterial` | [Reference](/fhir-elements/complex/reference) | `0..1` | Material or taxonomic/anatomical source for the substance |

## Resource-specific search parameters

| **Parameter** | **Type** | **Description** |
| --- | --- | --- |
| `code` | token | The specific code |

## Reference

Official FHIR R4 spec: [SubstanceSpecification](https://hl7.org/fhir/R4/substancespecification.html).  
Maturity: Draft (FMM 0).
