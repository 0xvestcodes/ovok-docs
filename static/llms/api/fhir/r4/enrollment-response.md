---
title: "EnrollmentResponse"
slug: /api/fhir/r4/enrollment-response
sidebar_label: "EnrollmentResponse"
description: "This resource provides enrollment and plan details from the processing of an EnrollmentRequest resource."
---

# EnrollmentResponse

This resource provides enrollment and plan details from the processing of an EnrollmentRequest resource.

These interaction paths describe standard FHIR R4 patterns. Availability can depend on the API capabilities enabled for your Ovok project.

| **Interaction** | **Method** | **Path** |
| --- | --- | --- |
| Read | `GET` | `/fhir/R4/EnrollmentResponse/[id]` |
| Vread | `GET` | `/fhir/R4/EnrollmentResponse/[id]/_history/[vid]` |
| Update | `PUT` | `/fhir/R4/EnrollmentResponse/[id]` |
| Patch | `PATCH` | `/fhir/R4/EnrollmentResponse/[id]` |
| Delete | `DELETE` | `/fhir/R4/EnrollmentResponse/[id]` |
| Create | `POST` | `/fhir/R4/EnrollmentResponse` |
| Search | `GET` | `/fhir/R4/EnrollmentResponse` |
| History | `GET` | `/fhir/R4/EnrollmentResponse/[id]/_history` |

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
| <span id="element-identifier"></span>`identifier` | [Identifier](/fhir-elements/complex/identifier) | `0..*` | Business Identifier |
| <span id="element-status"></span>`status` | [code](/fhir-elements/primitive/code) | `0..1` | active \| cancelled \| draft \| entered-in-error |
| <span id="element-request"></span>`request` | [Reference](/fhir-elements/complex/reference) | `0..1` | Claim reference |
| <span id="element-outcome"></span>`outcome` | [code](/fhir-elements/primitive/code) | `0..1` | queued \| complete \| error \| partial |
| <span id="element-disposition"></span>`disposition` | [string](/fhir-elements/primitive/string) | `0..1` | Disposition Message |
| <span id="element-created"></span>`created` | [dateTime](/fhir-elements/primitive/date-time) | `0..1` | Creation date |
| <span id="element-organization"></span>`organization` | [Reference](/fhir-elements/complex/reference) | `0..1` | Insurer |
| <span id="element-request-provider"></span>`requestProvider` | [Reference](/fhir-elements/complex/reference) | `0..1` | Responsible practitioner |

## Resource-specific search parameters

| **Parameter** | **Type** | **Description** |
| --- | --- | --- |
| `identifier` | token | The business identifier of the EnrollmentResponse |
| `request` | reference | The reference to the claim |
| `status` | token | The status of the enrollment response |

## Reference

Official FHIR R4 spec: [EnrollmentResponse](https://hl7.org/fhir/R4/enrollmentresponse.html).  
Maturity: Draft (FMM 0).
