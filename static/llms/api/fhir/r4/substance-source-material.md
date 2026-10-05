---
title: "SubstanceSourceMaterial"
slug: /api/fhir/r4/substance-source-material
sidebar_label: "SubstanceSourceMaterial"
description: "Source material shall capture information on the taxonomic and anatomical origins as well as the fraction of a material that can result in or can be modified to form a substance. This set of data elements shall be used to define polymer substances is"
---

# SubstanceSourceMaterial

Source material shall capture information on the taxonomic and anatomical origins as well as the fraction of a material that can result in or can be modified to form a substance. This set of data elements shall be used to define polymer substances isolated from biological matrices. Taxonomic and anatomical origins shall be described using a controlled vocabulary as required. This information is captured for naturally derived polymers ( . starch) and structurally diverse substances. For Organisms belonging to the Kingdom Plantae the Substance level defines the fresh material of a single species or infraspecies, the Herbal Drug and the Herbal preparation. For Herbal preparations, the fraction information will be captured at the Substance information level and additional information for herbal extracts will be captured at the Specified Substance Group 1 information level. See for further explanation the Substance Class: Structurally Diverse and the herbal annex.

These interaction paths describe standard FHIR R4 patterns. Availability can depend on the API capabilities enabled for your Ovok project.

| **Interaction** | **Method** | **Path** |
| --- | --- | --- |
| Read | `GET` | `/fhir/R4/SubstanceSourceMaterial/[id]` |
| Vread | `GET` | `/fhir/R4/SubstanceSourceMaterial/[id]/_history/[vid]` |
| Update | `PUT` | `/fhir/R4/SubstanceSourceMaterial/[id]` |
| Patch | `PATCH` | `/fhir/R4/SubstanceSourceMaterial/[id]` |
| Delete | `DELETE` | `/fhir/R4/SubstanceSourceMaterial/[id]` |
| Create | `POST` | `/fhir/R4/SubstanceSourceMaterial` |
| Search | `GET` | `/fhir/R4/SubstanceSourceMaterial` |
| History | `GET` | `/fhir/R4/SubstanceSourceMaterial/[id]/_history` |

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
| <span id="element-source-material-class"></span>`sourceMaterialClass` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..1` | General high level classification of the source material specific to the origin of the material |
| <span id="element-source-material-type"></span>`sourceMaterialType` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..1` | The type of the source material shall be specified based on a controlled vocabulary. For vaccines, this subclause refers to the class of infectious agent |
| <span id="element-source-material-state"></span>`sourceMaterialState` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..1` | The state of the source material when extracted |
| <span id="element-organism-id"></span>`organismId` | [Identifier](/fhir-elements/complex/identifier) | `0..1` | The unique identifier associated with the source material parent organism shall be specified |
| <span id="element-organism-name"></span>`organismName` | [string](/fhir-elements/primitive/string) | `0..1` | The organism accepted Scientific name shall be provided based on the organism taxonomy |
| <span id="element-parent-substance-id"></span>`parentSubstanceId` | [Identifier](/fhir-elements/complex/identifier) | `0..*` | The parent of the herbal drug Ginkgo biloba, Leaf is the substance ID of the substance (fresh) of Ginkgo biloba L. or Ginkgo biloba L. (Whole plant) |
| <span id="element-parent-substance-name"></span>`parentSubstanceName` | [string](/fhir-elements/primitive/string) | `0..*` | The parent substance of the Herbal Drug, or Herbal preparation |
| <span id="element-country-of-origin"></span>`countryOfOrigin` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..*` | The country where the plant material is harvested or the countries where the plasma is sourced from as laid down in accordance with the Plasma Master File. For “Plasma-derived substances” the attribute country of origin provides information about the countries used for the manufacturing of the Cryopoor plama or Crioprecipitate |
| <span id="element-geographical-location"></span>`geographicalLocation` | [string](/fhir-elements/primitive/string) | `0..*` | The place/region where the plant is harvested or the places/regions where the animal source material has its habitat |
| <span id="element-development-stage"></span>`developmentStage` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..1` | Stage of life for animals, plants, insects and microorganisms. This information shall be provided only when the substance is significantly different in these stages (e.g. foetal bovine serum) |
| <span id="element-fraction-description"></span>`fractionDescription` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..*` | Many complex materials are fractions of parts of plants, animals, or minerals. Fraction elements are often necessary to define both Substances and Specified Group 1 Substances. For substances derived from Plants, fraction information will be captured at the Substance information level ( . Oils, Juices and Exudates). Additional information for Extracts, such as extraction solvent composition, will be captured at the Specified Substance Group 1 information level. For plasma-derived products fraction information will be captured at the Substance and the Specified Substance Group 1 levels |
| <span id="element-organism"></span>`organism` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..1` | This subclause describes the organism which the substance is derived from. For vaccines, the parent organism shall be specified based on these subclause elements. As an example, full taxonomy will be described for the Substance Name: ., Leaf |
| <span id="element-part-description"></span>`partDescription` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..*` | To do |

## Resource-specific search parameters

| **Parameter** | **Type** | **Description** |
| --- | --- | --- |
| — | — | No resource-specific search parameters are listed in the package. |

## Reference

Official FHIR R4 spec: [SubstanceSourceMaterial](https://hl7.org/fhir/R4/substancesourcematerial.html).  
Maturity: Draft (FMM 0).
