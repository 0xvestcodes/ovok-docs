---
title: "CatalogEntry"
slug: /api/fhir/r4/catalog-entry
sidebar_label: "CatalogEntry"
description: "Catalog entries are wrappers that contextualize items included in a catalog."
---

# CatalogEntry

Catalog entries are wrappers that contextualize items included in a catalog.

These interaction paths describe standard FHIR R4 patterns. Availability can depend on the API capabilities enabled for your Ovok project.

| **Interaction** | **Method** | **Path** |
| --- | --- | --- |
| Read | `GET` | `/fhir/R4/CatalogEntry/[id]` |
| Vread | `GET` | `/fhir/R4/CatalogEntry/[id]/_history/[vid]` |
| Update | `PUT` | `/fhir/R4/CatalogEntry/[id]` |
| Patch | `PATCH` | `/fhir/R4/CatalogEntry/[id]` |
| Delete | `DELETE` | `/fhir/R4/CatalogEntry/[id]` |
| Create | `POST` | `/fhir/R4/CatalogEntry` |
| Search | `GET` | `/fhir/R4/CatalogEntry` |
| History | `GET` | `/fhir/R4/CatalogEntry/[id]/_history` |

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
| <span id="element-identifier"></span>`identifier` | [Identifier](/fhir-elements/complex/identifier) | `0..*` | Unique identifier of the catalog item |
| <span id="element-type"></span>`type` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..1` | The type of item - medication, device, service, protocol or other |
| <span id="element-orderable"></span>`orderable` | [boolean](/fhir-elements/primitive/boolean) | `1..1` | Whether the entry represents an orderable item |
| <span id="element-referenced-item"></span>`referencedItem` | [Reference](/fhir-elements/complex/reference) | `1..1` | The item that is being defined |
| <span id="element-additional-identifier"></span>`additionalIdentifier` | [Identifier](/fhir-elements/complex/identifier) | `0..*` | Any additional identifier(s) for the catalog item, in the same granularity or concept |
| <span id="element-classification"></span>`classification` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..*` | Classification (category or class) of the item entry |
| <span id="element-status"></span>`status` | [code](/fhir-elements/primitive/code) | `0..1` | draft \| active \| retired \| unknown |
| <span id="element-validity-period"></span>`validityPeriod` | [Period](/fhir-elements/complex/period) | `0..1` | The time period in which this catalog entry is expected to be active |
| <span id="element-valid-to"></span>`validTo` | [dateTime](/fhir-elements/primitive/date-time) | `0..1` | The date until which this catalog entry is expected to be active |
| <span id="element-last-updated"></span>`lastUpdated` | [dateTime](/fhir-elements/primitive/date-time) | `0..1` | When was this catalog last updated |
| <span id="element-additional-characteristic"></span>`additionalCharacteristic` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..*` | Additional characteristics of the catalog entry |
| <span id="element-additional-classification"></span>`additionalClassification` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..*` | Additional classification of the catalog entry |
| <span id="element-related-entry"></span>`relatedEntry` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..*` | An item that this catalog entry is related to |

## Resource-specific search parameters

| **Parameter** | **Type** | **Description** |
| --- | --- | --- |
| — | — | No resource-specific search parameters are listed in the package. |

## Reference

Official FHIR R4 spec: [CatalogEntry](https://hl7.org/fhir/R4/catalogentry.html).  
Maturity: Draft (FMM 0).
