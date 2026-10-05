---
title: "Library"
slug: /api/fhir/r4/library
sidebar_label: "Library"
description: "The Library resource is a general-purpose container for knowledge asset definitions. It can be used to describe and expose existing knowledge assets such as logic libraries and information model descriptions, as well as to describe a collection of kn"
---

# Library

The Library resource is a general-purpose container for knowledge asset definitions. It can be used to describe and expose existing knowledge assets such as logic libraries and information model descriptions, as well as to describe a collection of knowledge assets.

These interaction paths describe standard FHIR R4 patterns. Availability can depend on the API capabilities enabled for your Ovok project.

| **Interaction** | **Method** | **Path** |
| --- | --- | --- |
| Read | `GET` | `/fhir/R4/Library/[id]` |
| Vread | `GET` | `/fhir/R4/Library/[id]/_history/[vid]` |
| Update | `PUT` | `/fhir/R4/Library/[id]` |
| Patch | `PATCH` | `/fhir/R4/Library/[id]` |
| Delete | `DELETE` | `/fhir/R4/Library/[id]` |
| Create | `POST` | `/fhir/R4/Library` |
| Search | `GET` | `/fhir/R4/Library` |
| History | `GET` | `/fhir/R4/Library/[id]/_history` |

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
| <span id="element-url"></span>`url` | [uri](/fhir-elements/primitive/uri) | `0..1` | Canonical identifier for this library, represented as a URI (globally unique) |
| <span id="element-identifier"></span>`identifier` | [Identifier](/fhir-elements/complex/identifier) | `0..*` | Additional identifier for the library |
| <span id="element-version"></span>`version` | [string](/fhir-elements/primitive/string) | `0..1` | Business version of the library |
| <span id="element-name"></span>`name` | [string](/fhir-elements/primitive/string) | `0..1` | Name for this library (computer friendly) |
| <span id="element-title"></span>`title` | [string](/fhir-elements/primitive/string) | `0..1` | Name for this library (human friendly) |
| <span id="element-subtitle"></span>`subtitle` | [string](/fhir-elements/primitive/string) | `0..1` | Subordinate title of the library |
| <span id="element-status"></span>`status` | [code](/fhir-elements/primitive/code) | `1..1` | draft \| active \| retired \| unknown |
| <span id="element-experimental"></span>`experimental` | [boolean](/fhir-elements/primitive/boolean) | `0..1` | For testing purposes, not real usage |
| <span id="element-type"></span>`type` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `1..1` | logic-library \| model-definition \| asset-collection \| module-definition |
| <span id="element-subject-x"></span>`subject[x]` | [CodeableConcept](/fhir-elements/complex/codeable-concept), [Reference](/fhir-elements/complex/reference) | `0..1` | Type of individual the library content is focused on |
| <span id="element-date"></span>`date` | [dateTime](/fhir-elements/primitive/date-time) | `0..1` | Date last changed |
| <span id="element-publisher"></span>`publisher` | [string](/fhir-elements/primitive/string) | `0..1` | Name of the publisher (organization or individual) |
| <span id="element-contact"></span>`contact` | [ContactDetail](/fhir-elements/complex/contact-detail) | `0..*` | Contact details for the publisher |
| <span id="element-description"></span>`description` | [markdown](/fhir-elements/primitive/markdown) | `0..1` | Natural language description of the library |
| <span id="element-use-context"></span>`useContext` | [UsageContext](/fhir-elements/complex/usage-context) | `0..*` | The context that the content is intended to support |
| <span id="element-jurisdiction"></span>`jurisdiction` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..*` | Intended jurisdiction for library (if applicable) |
| <span id="element-purpose"></span>`purpose` | [markdown](/fhir-elements/primitive/markdown) | `0..1` | Why this library is defined |
| <span id="element-usage"></span>`usage` | [string](/fhir-elements/primitive/string) | `0..1` | Describes the clinical usage of the library |
| <span id="element-copyright"></span>`copyright` | [markdown](/fhir-elements/primitive/markdown) | `0..1` | Use and/or publishing restrictions |
| <span id="element-approval-date"></span>`approvalDate` | [date](/fhir-elements/primitive/date) | `0..1` | When the library was approved by publisher |
| <span id="element-last-review-date"></span>`lastReviewDate` | [date](/fhir-elements/primitive/date) | `0..1` | When the library was last reviewed |
| <span id="element-effective-period"></span>`effectivePeriod` | [Period](/fhir-elements/complex/period) | `0..1` | When the library is expected to be used |
| <span id="element-topic"></span>`topic` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..*` | E.g. Education, Treatment, Assessment, etc. |
| <span id="element-author"></span>`author` | [ContactDetail](/fhir-elements/complex/contact-detail) | `0..*` | Who authored the content |
| <span id="element-editor"></span>`editor` | [ContactDetail](/fhir-elements/complex/contact-detail) | `0..*` | Who edited the content |
| <span id="element-reviewer"></span>`reviewer` | [ContactDetail](/fhir-elements/complex/contact-detail) | `0..*` | Who reviewed the content |
| <span id="element-endorser"></span>`endorser` | [ContactDetail](/fhir-elements/complex/contact-detail) | `0..*` | Who endorsed the content |
| <span id="element-related-artifact"></span>`relatedArtifact` | [RelatedArtifact](/fhir-elements/complex/related-artifact) | `0..*` | Additional documentation, citations, etc. |
| <span id="element-parameter"></span>`parameter` | [ParameterDefinition](/fhir-elements/complex/parameter-definition) | `0..*` | Parameters defined by the library |
| <span id="element-data-requirement"></span>`dataRequirement` | [DataRequirement](/fhir-elements/complex/data-requirement) | `0..*` | What data is referenced by this library |
| <span id="element-content"></span>`content` | [Attachment](/fhir-elements/complex/attachment) | `0..*` | Contents of the library, either embedded or referenced |

## Resource-specific search parameters

| **Parameter** | **Type** | **Description** |
| --- | --- | --- |
| `composed-of` | reference | What resource is being referenced |
| `content-type` | token | The type of content in the library (e.g. text/cql) |
| `context` | token | A use context assigned to the library |
| `context-quantity` | quantity | A quantity- or range-valued use context assigned to the library |
| `context-type` | token | A type of use context assigned to the library |
| `context-type-quantity` | composite | A use context type and quantity- or range-based value assigned to the library |
| `context-type-value` | composite | A use context type and value assigned to the library |
| `date` | date | The library publication date |
| `depends-on` | reference | What resource is being referenced |
| `derived-from` | reference | What resource is being referenced |
| `description` | string | The description of the library |
| `effective` | date | The time during which the library is intended to be in use |
| `identifier` | token | External identifier for the library |
| `jurisdiction` | token | Intended jurisdiction for the library |
| `name` | string | Computationally friendly name of the library |
| `predecessor` | reference | What resource is being referenced |
| `publisher` | string | Name of the publisher of the library |
| `status` | token | The current status of the library |
| `successor` | reference | What resource is being referenced |
| `title` | string | The human-friendly name of the library |
| `topic` | token | Topics associated with the module |
| `type` | token | The type of the library (e.g. logic-library, model-definition, asset-collection, module-definition) |
| `url` | uri | The uri that identifies the library |
| `version` | token | The business version of the library |

## Reference

Official FHIR R4 spec: [Library](https://hl7.org/fhir/R4/library.html).  
Maturity: Trial Use 2 (FMM 2).
