---
title: "BiologicallyDerivedProduct"
slug: /api/fhir/r4/biologically-derived-product
sidebar_label: "BiologicallyDerivedProduct"
description: "A material substance originating from a biological entity intended to be transplanted or infused into another (possibly the same) biological entity."
---

# BiologicallyDerivedProduct

A material substance originating from a biological entity intended to be transplanted or infused into another (possibly the same) biological entity.

These interaction paths describe standard FHIR R4 patterns. Availability can depend on the API capabilities enabled for your Ovok project.

| **Interaction** | **Method** | **Path** |
| --- | --- | --- |
| Read | `GET` | `/fhir/R4/BiologicallyDerivedProduct/[id]` |
| Vread | `GET` | `/fhir/R4/BiologicallyDerivedProduct/[id]/_history/[vid]` |
| Update | `PUT` | `/fhir/R4/BiologicallyDerivedProduct/[id]` |
| Patch | `PATCH` | `/fhir/R4/BiologicallyDerivedProduct/[id]` |
| Delete | `DELETE` | `/fhir/R4/BiologicallyDerivedProduct/[id]` |
| Create | `POST` | `/fhir/R4/BiologicallyDerivedProduct` |
| Search | `GET` | `/fhir/R4/BiologicallyDerivedProduct` |
| History | `GET` | `/fhir/R4/BiologicallyDerivedProduct/[id]/_history` |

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
| <span id="element-identifier"></span>`identifier` | [Identifier](/fhir-elements/complex/identifier) | `0..*` | External ids for this item |
| <span id="element-product-category"></span>`productCategory` | [code](/fhir-elements/primitive/code) | `0..1` | organ \| tissue \| fluid \| cells \| biologicalAgent |
| <span id="element-product-code"></span>`productCode` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..1` | What this biologically derived product is |
| <span id="element-status"></span>`status` | [code](/fhir-elements/primitive/code) | `0..1` | available \| unavailable |
| <span id="element-request"></span>`request` | [Reference](/fhir-elements/complex/reference) | `0..*` | Procedure request |
| <span id="element-quantity"></span>`quantity` | [integer](/fhir-elements/primitive/integer) | `0..1` | The amount of this biologically derived product |
| <span id="element-parent"></span>`parent` | [Reference](/fhir-elements/complex/reference) | `0..*` | BiologicallyDerivedProduct parent |
| <span id="element-collection"></span>`collection` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..1` | How this product was collected |
| <span id="element-processing"></span>`processing` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..*` | Any processing of the product during collection |
| <span id="element-manipulation"></span>`manipulation` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..1` | Any manipulation of product post-collection |
| <span id="element-storage"></span>`storage` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..*` | Product storage |

## Resource-specific search parameters

| **Parameter** | **Type** | **Description** |
| --- | --- | --- |
| — | — | No resource-specific search parameters are listed in the package. |

## Reference

Official FHIR R4 spec: [BiologicallyDerivedProduct](https://hl7.org/fhir/R4/biologicallyderivedproduct.html).  
Maturity: Draft (FMM 0).
