---
title: "Timing"
slug: /fhir-elements/complex/timing
sidebar_label: "Timing"
description: "Base StructureDefinition for Timing Type: Specifies an event that may occur multiple times. Timing schedules are used to record when things are planned, expected or requested to occur. The most common usage is in dosage instructions for medications. "
---

# Timing

Base StructureDefinition for Timing Type: Specifies an event that may occur multiple times. Timing schedules are used to record when things are planned, expected or requested to occur. The most common usage is in dosage instructions for medications. They are also used when planning care of various kinds, and may be used for reporting the schedule to which past regular activities were carried out.

Complex data type in FHIR R4. Maturity: Not stated.

## Elements

| **Element** | **Type** | **Cardinality** | **Description** |
| --- | --- | --- | --- |
| <span id="element-id"></span>`id` | [string](/fhir-elements/primitive/string) | `0..1` | Unique id for inter-element referencing |
| <span id="element-extension"></span>`extension` | [Extension](/fhir-elements/complex/extension) | `0..*` | Additional content defined by implementations |
| <span id="element-modifier-extension"></span>`modifierExtension` | [Extension](/fhir-elements/complex/extension) | `0..*` | Extensions that cannot be ignored even if unrecognized |
| <span id="element-event"></span>`event` | [dateTime](/fhir-elements/primitive/date-time) | `0..*` | When the event occurs |
| <span id="element-repeat"></span>`repeat` | [Element](/fhir-elements/complex/element) | `0..1` | When the event is to occur |
| <span id="element-code"></span>`code` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..1` | BID \| TID \| QID \| AM \| PM \| QD \| QOD \| + |

## Reference

Official FHIR R4 specification: [Timing](https://hl7.org/fhir/R4/datatypes.html#Timing).
