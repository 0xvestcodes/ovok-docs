---
title: "EffectEvidenceSynthesis"
slug: /api/fhir/r4/effect-evidence-synthesis
sidebar_label: "EffectEvidenceSynthesis"
description: "The EffectEvidenceSynthesis resource describes the difference in an outcome between exposures states in a population where the effect estimate is derived from a combination of research studies."
---

# EffectEvidenceSynthesis

The EffectEvidenceSynthesis resource describes the difference in an outcome between exposures states in a population where the effect estimate is derived from a combination of research studies.

These interaction paths describe standard FHIR R4 patterns. Availability can depend on the API capabilities enabled for your Ovok project.

| **Interaction** | **Method** | **Path** |
| --- | --- | --- |
| Read | `GET` | `/fhir/R4/EffectEvidenceSynthesis/[id]` |
| Vread | `GET` | `/fhir/R4/EffectEvidenceSynthesis/[id]/_history/[vid]` |
| Update | `PUT` | `/fhir/R4/EffectEvidenceSynthesis/[id]` |
| Patch | `PATCH` | `/fhir/R4/EffectEvidenceSynthesis/[id]` |
| Delete | `DELETE` | `/fhir/R4/EffectEvidenceSynthesis/[id]` |
| Create | `POST` | `/fhir/R4/EffectEvidenceSynthesis` |
| Search | `GET` | `/fhir/R4/EffectEvidenceSynthesis` |
| History | `GET` | `/fhir/R4/EffectEvidenceSynthesis/[id]/_history` |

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
| <span id="element-url"></span>`url` | [uri](/fhir-elements/primitive/uri) | `0..1` | Canonical identifier for this effect evidence synthesis, represented as a URI (globally unique) |
| <span id="element-identifier"></span>`identifier` | [Identifier](/fhir-elements/complex/identifier) | `0..*` | Additional identifier for the effect evidence synthesis |
| <span id="element-version"></span>`version` | [string](/fhir-elements/primitive/string) | `0..1` | Business version of the effect evidence synthesis |
| <span id="element-name"></span>`name` | [string](/fhir-elements/primitive/string) | `0..1` | Name for this effect evidence synthesis (computer friendly) |
| <span id="element-title"></span>`title` | [string](/fhir-elements/primitive/string) | `0..1` | Name for this effect evidence synthesis (human friendly) |
| <span id="element-status"></span>`status` | [code](/fhir-elements/primitive/code) | `1..1` | draft \| active \| retired \| unknown |
| <span id="element-date"></span>`date` | [dateTime](/fhir-elements/primitive/date-time) | `0..1` | Date last changed |
| <span id="element-publisher"></span>`publisher` | [string](/fhir-elements/primitive/string) | `0..1` | Name of the publisher (organization or individual) |
| <span id="element-contact"></span>`contact` | [ContactDetail](/fhir-elements/complex/contact-detail) | `0..*` | Contact details for the publisher |
| <span id="element-description"></span>`description` | [markdown](/fhir-elements/primitive/markdown) | `0..1` | Natural language description of the effect evidence synthesis |
| <span id="element-note"></span>`note` | [Annotation](/fhir-elements/complex/annotation) | `0..*` | Used for footnotes or explanatory notes |
| <span id="element-use-context"></span>`useContext` | [UsageContext](/fhir-elements/complex/usage-context) | `0..*` | The context that the content is intended to support |
| <span id="element-jurisdiction"></span>`jurisdiction` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..*` | Intended jurisdiction for effect evidence synthesis (if applicable) |
| <span id="element-copyright"></span>`copyright` | [markdown](/fhir-elements/primitive/markdown) | `0..1` | Use and/or publishing restrictions |
| <span id="element-approval-date"></span>`approvalDate` | [date](/fhir-elements/primitive/date) | `0..1` | When the effect evidence synthesis was approved by publisher |
| <span id="element-last-review-date"></span>`lastReviewDate` | [date](/fhir-elements/primitive/date) | `0..1` | When the effect evidence synthesis was last reviewed |
| <span id="element-effective-period"></span>`effectivePeriod` | [Period](/fhir-elements/complex/period) | `0..1` | When the effect evidence synthesis is expected to be used |
| <span id="element-topic"></span>`topic` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..*` | The category of the EffectEvidenceSynthesis, such as Education, Treatment, Assessment, etc. |
| <span id="element-author"></span>`author` | [ContactDetail](/fhir-elements/complex/contact-detail) | `0..*` | Who authored the content |
| <span id="element-editor"></span>`editor` | [ContactDetail](/fhir-elements/complex/contact-detail) | `0..*` | Who edited the content |
| <span id="element-reviewer"></span>`reviewer` | [ContactDetail](/fhir-elements/complex/contact-detail) | `0..*` | Who reviewed the content |
| <span id="element-endorser"></span>`endorser` | [ContactDetail](/fhir-elements/complex/contact-detail) | `0..*` | Who endorsed the content |
| <span id="element-related-artifact"></span>`relatedArtifact` | [RelatedArtifact](/fhir-elements/complex/related-artifact) | `0..*` | Additional documentation, citations, etc. |
| <span id="element-synthesis-type"></span>`synthesisType` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..1` | Type of synthesis |
| <span id="element-study-type"></span>`studyType` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..1` | Type of study |
| <span id="element-population"></span>`population` | [Reference](/fhir-elements/complex/reference) | `1..1` | What population? |
| <span id="element-exposure"></span>`exposure` | [Reference](/fhir-elements/complex/reference) | `1..1` | What exposure? |
| <span id="element-exposure-alternative"></span>`exposureAlternative` | [Reference](/fhir-elements/complex/reference) | `1..1` | What comparison exposure? |
| <span id="element-outcome"></span>`outcome` | [Reference](/fhir-elements/complex/reference) | `1..1` | What outcome? |
| <span id="element-sample-size"></span>`sampleSize` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..1` | What sample size was involved? |
| <span id="element-results-by-exposure"></span>`resultsByExposure` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..*` | What was the result per exposure? |
| <span id="element-effect-estimate"></span>`effectEstimate` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..*` | What was the estimated effect |
| <span id="element-certainty"></span>`certainty` | [BackboneElement](/fhir-elements/complex/backbone-element) | `0..*` | How certain is the effect |

## Resource-specific search parameters

| **Parameter** | **Type** | **Description** |
| --- | --- | --- |
| `context` | token | A use context assigned to the effect evidence synthesis |
| `context-quantity` | quantity | A quantity- or range-valued use context assigned to the effect evidence synthesis |
| `context-type` | token | A type of use context assigned to the effect evidence synthesis |
| `context-type-quantity` | composite | A use context type and quantity- or range-based value assigned to the effect evidence synthesis |
| `context-type-value` | composite | A use context type and value assigned to the effect evidence synthesis |
| `date` | date | The effect evidence synthesis publication date |
| `description` | string | The description of the effect evidence synthesis |
| `effective` | date | The time during which the effect evidence synthesis is intended to be in use |
| `identifier` | token | External identifier for the effect evidence synthesis |
| `jurisdiction` | token | Intended jurisdiction for the effect evidence synthesis |
| `name` | string | Computationally friendly name of the effect evidence synthesis |
| `publisher` | string | Name of the publisher of the effect evidence synthesis |
| `status` | token | The current status of the effect evidence synthesis |
| `title` | string | The human-friendly name of the effect evidence synthesis |
| `url` | uri | The uri that identifies the effect evidence synthesis |
| `version` | token | The business version of the effect evidence synthesis |

## Reference

Official FHIR R4 spec: [EffectEvidenceSynthesis](https://hl7.org/fhir/R4/effectevidencesynthesis.html).  
Maturity: Draft (FMM 0).
