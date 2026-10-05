---
title: "MedicinalProductIngredient"
slug: /api/fhir/r4/medicinal-product-ingredient
sidebar_label: "MedicinalProductIngredient"
description: "An ingredient of a manufactured item or pharmaceutical product."
---

# MedicinalProductIngredient

An ingredient of a manufactured item or pharmaceutical product.

These interaction paths describe standard FHIR R4 patterns. Availability can depend on the API capabilities enabled for your Ovok project.

| **Interaction** | **Method** | **Path** |
| --- | --- | --- |
| Read | `GET` | `/fhir/R4/MedicinalProductIngredient/[id]` |
| Vread | `GET` | `/fhir/R4/MedicinalProductIngredient/[id]/_history/[vid]` |
| Update | `PUT` | `/fhir/R4/MedicinalProductIngredient/[id]` |
| Patch | `PATCH` | `/fhir/R4/MedicinalProductIngredient/[id]` |
| Delete | `DELETE` | `/fhir/R4/MedicinalProductIngredient/[id]` |
| Create | `POST` | `/fhir/R4/MedicinalProductIngredient` |
| Search | `GET` | `/fhir/R4/MedicinalProductIngredient` |
| History | `GET` | `/fhir/R4/MedicinalProductIngredient/[id]/_history` |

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
| <span id="element-identifier"></span>`identifier` | [Identifier](/fhir-elements/complex/identifier) | `0..1` | Identifier for the ingredient |
| <span id="element-role"></span>`role` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `1..1` | Ingredient role e.g. Active ingredient, excipient |
| <span id="element-allergenic-indicator"></span>`allergenicIndicator` | [boolean](/fhir-elements/primitive/boolean) | `0..1` | If the ingredient is a known or suspected allergen |
| <span id="element-manufacturer"></span>`manufacturer` | [Reference](/fhir-elements/complex/reference) | `0..*` | Manufacturer of this Ingredient |
| <span id="element-specified-substance"></span>`specifiedSubstance` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..*` | A specified substance that comprises this ingredient |
| <span id="element-substance"></span>`substance` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..1` | The ingredient substance |

## Resource-specific search parameters

| **Parameter** | **Type** | **Description** |
| --- | --- | --- |
| — | — | No resource-specific search parameters are listed in the package. |

## Reference

Official FHIR R4 spec: [MedicinalProductIngredient](https://hl7.org/fhir/R4/medicinalproductingredient.html).  
Maturity: Draft (FMM 0).
