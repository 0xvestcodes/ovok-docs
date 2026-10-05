---
title: "TriggerDefinition"
slug: /fhir-elements/complex/trigger-definition
sidebar_label: "TriggerDefinition"
description: "Base StructureDefinition for TriggerDefinition Type: A description of a triggering event. Triggering events can be named events, data events, or periodic, as determined by the type element."
---

# TriggerDefinition

Base StructureDefinition for TriggerDefinition Type: A description of a triggering event. Triggering events can be named events, data events, or periodic, as determined by the type element.

Complex data type in FHIR R4. Maturity: Not stated.

## Elements

| **Element** | **Type** | **Cardinality** | **Description** |
| --- | --- | --- | --- |
| <span id="element-id"></span>`id` | [string](/fhir-elements/primitive/string) | `0..1` | Unique id for inter-element referencing |
| <span id="element-extension"></span>`extension` | [Extension](/fhir-elements/complex/extension) | `0..*` | Additional content defined by implementations |
| <span id="element-type"></span>`type` | [code](/fhir-elements/primitive/code) | `1..1` | named-event \| periodic \| data-changed \| data-added \| data-modified \| data-removed \| data-accessed \| data-access-ended |
| <span id="element-name"></span>`name` | [string](/fhir-elements/primitive/string) | `0..1` | Name or URI that identifies the event |
| <span id="element-timing-x"></span>`timing[x]` | [Timing](/fhir-elements/complex/timing), [Reference](/fhir-elements/complex/reference), [date](/fhir-elements/primitive/date), [dateTime](/fhir-elements/primitive/date-time) | `0..1` | Timing of the event |
| <span id="element-data"></span>`data` | [DataRequirement](/fhir-elements/complex/data-requirement) | `0..*` | Triggering data of the event (multiple = 'and') |
| <span id="element-condition"></span>`condition` | [Expression](/fhir-elements/complex/expression) | `0..1` | Whether the event triggers (boolean expression) |

## Reference

Official FHIR R4 specification: [TriggerDefinition](https://hl7.org/fhir/R4/datatypes.html#TriggerDefinition).
