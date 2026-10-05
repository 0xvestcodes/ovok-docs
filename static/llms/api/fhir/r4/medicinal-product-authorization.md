---
title: "MedicinalProductAuthorization"
slug: /api/fhir/r4/medicinal-product-authorization
sidebar_label: "MedicinalProductAuthorization"
description: "The regulatory authorization of a medicinal product."
---

# MedicinalProductAuthorization

The regulatory authorization of a medicinal product.

These interaction paths describe standard FHIR R4 patterns. Availability can depend on the API capabilities enabled for your Ovok project.

| **Interaction** | **Method** | **Path** |
| --- | --- | --- |
| Read | `GET` | `/fhir/R4/MedicinalProductAuthorization/[id]` |
| Vread | `GET` | `/fhir/R4/MedicinalProductAuthorization/[id]/_history/[vid]` |
| Update | `PUT` | `/fhir/R4/MedicinalProductAuthorization/[id]` |
| Patch | `PATCH` | `/fhir/R4/MedicinalProductAuthorization/[id]` |
| Delete | `DELETE` | `/fhir/R4/MedicinalProductAuthorization/[id]` |
| Create | `POST` | `/fhir/R4/MedicinalProductAuthorization` |
| Search | `GET` | `/fhir/R4/MedicinalProductAuthorization` |
| History | `GET` | `/fhir/R4/MedicinalProductAuthorization/[id]/_history` |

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
| <span id="element-identifier"></span>`identifier` | [Identifier](/fhir-elements/complex/identifier) | `0..*` | Business identifier for the marketing authorization, as assigned by a regulator |
| <span id="element-subject"></span>`subject` | [Reference](/fhir-elements/complex/reference) | `0..1` | The medicinal product that is being authorized |
| <span id="element-country"></span>`country` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..*` | The country in which the marketing authorization has been granted |
| <span id="element-jurisdiction"></span>`jurisdiction` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..*` | Jurisdiction within a country |
| <span id="element-status"></span>`status` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..1` | The status of the marketing authorization |
| <span id="element-status-date"></span>`statusDate` | [dateTime](/fhir-elements/primitive/date-time) | `0..1` | The date at which the given status has become applicable |
| <span id="element-restore-date"></span>`restoreDate` | [dateTime](/fhir-elements/primitive/date-time) | `0..1` | The date when a suspended the marketing or the marketing authorization of the product is anticipated to be restored |
| <span id="element-validity-period"></span>`validityPeriod` | [Period](/fhir-elements/complex/period) | `0..1` | The beginning of the time period in which the marketing authorization is in the specific status shall be specified A complete date consisting of day, month and year shall be specified using the ISO 8601 date format |
| <span id="element-data-exclusivity-period"></span>`dataExclusivityPeriod` | [Period](/fhir-elements/complex/period) | `0..1` | A period of time after authorization before generic product applicatiosn can be submitted |
| <span id="element-date-of-first-authorization"></span>`dateOfFirstAuthorization` | [dateTime](/fhir-elements/primitive/date-time) | `0..1` | The date when the first authorization was granted by a Medicines Regulatory Agency |
| <span id="element-international-birth-date"></span>`internationalBirthDate` | [dateTime](/fhir-elements/primitive/date-time) | `0..1` | Date of first marketing authorization for a company's new medicinal product in any country in the World |
| <span id="element-legal-basis"></span>`legalBasis` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..1` | The legal framework against which this authorization is granted |
| <span id="element-jurisdictional-authorization"></span>`jurisdictionalAuthorization` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..*` | Authorization in areas within a country |
| <span id="element-holder"></span>`holder` | [Reference](/fhir-elements/complex/reference) | `0..1` | Marketing Authorization Holder |
| <span id="element-regulator"></span>`regulator` | [Reference](/fhir-elements/complex/reference) | `0..1` | Medicines Regulatory Agency |
| <span id="element-procedure"></span>`procedure` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..1` | The regulatory procedure for granting or amending a marketing authorization |

## Resource-specific search parameters

| **Parameter** | **Type** | **Description** |
| --- | --- | --- |
| `country` | token | The country in which the marketing authorization has been granted |
| `holder` | reference | Marketing Authorization Holder |
| `identifier` | token | Business identifier for the marketing authorization, as assigned by a regulator |
| `status` | token | The status of the marketing authorization |
| `subject` | reference | The medicinal product that is being authorized |

## Reference

Official FHIR R4 spec: [MedicinalProductAuthorization](https://hl7.org/fhir/R4/medicinalproductauthorization.html).  
Maturity: Draft (FMM 0).
