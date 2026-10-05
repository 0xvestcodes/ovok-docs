---
title: "OperationOutcome"
slug: /api/fhir/r4/operation-outcome
sidebar_label: "OperationOutcome"
description: "A collection of error, warning, or information messages that result from a system action."
---

# OperationOutcome

A collection of error, warning, or information messages that result from a system action.

These interaction paths describe standard FHIR R4 patterns. Availability can depend on the API capabilities enabled for your Ovok project.

| **Interaction** | **Method** | **Path** |
| --- | --- | --- |
| Read | `GET` | `/fhir/R4/OperationOutcome/[id]` |
| Vread | `GET` | `/fhir/R4/OperationOutcome/[id]/_history/[vid]` |
| Update | `PUT` | `/fhir/R4/OperationOutcome/[id]` |
| Patch | `PATCH` | `/fhir/R4/OperationOutcome/[id]` |
| Delete | `DELETE` | `/fhir/R4/OperationOutcome/[id]` |
| Create | `POST` | `/fhir/R4/OperationOutcome` |
| Search | `GET` | `/fhir/R4/OperationOutcome` |
| History | `GET` | `/fhir/R4/OperationOutcome/[id]/_history` |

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
| <span id="element-issue"></span>`issue` | [BackboneElement](/fhir-elements/complex/backbone-element) | `1..*` | A single issue associated with the action |

## Resource-specific search parameters

| **Parameter** | **Type** | **Description** |
| --- | --- | --- |
| — | — | No resource-specific search parameters are listed in the package. |

## Reference

Official FHIR R4 spec: [OperationOutcome](https://hl7.org/fhir/R4/operationoutcome.html).  
Maturity: Trial Use 5 (FMM 5).
