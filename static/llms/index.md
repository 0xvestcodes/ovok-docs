---
title: Welcome to Ovok
slug: /
sidebar_label: Welcome to Ovok
sidebar_position: 1
description: Welcome to Ovok. Find your way through setup, workflows, SDKs, and implementation guides.
---

# Welcome to Ovok

<div className="welcome-grid">
  <a className="welcome-tile" href="#get-started">
    <h3>Get Started</h3>
    <p>Set up and run your medical application in 5 minutes</p>
  </a>
  <a className="welcome-tile" href="#plan-your-workflows">
    <h3>Plan your Workflows</h3>
    <p>Learn Ovok and plan your workflows</p>
  </a>
  <a className="welcome-tile" href="#build-on-ovok">
    <h3>Build On Ovok</h3>
    <p>Build patient and clinician apps for different care workflows</p>
  </a>
  <a className="welcome-tile" href="#reference-material">
    <h3>Reference Material</h3>
    <p>Browse HL7 FHIR documentation and Ovok guides</p>
  </a>
</div>

## What is Ovok?

Ovok is Actimi's backend platform for teams building remote patient-monitoring products. It brings together FHIR-based clinical data, connected-device readings, and care workflows, giving your application a foundation for patient and clinician experiences.

Ovok provides:

- **A FHIR data layer** — Work with patient, device, and observation data through standard FHIR APIs, alongside focused operations for common monitoring workflows.
- **Device connectivity** — Bring readings from supported blood-pressure monitors, sleep radars, SpO₂ monitors, urine analysers, wearables, and other devices into your application. Access current telemetry and reading history through the API.
- **Care operations** — Organize work across projects and sub-projects, and support patient management, thresholds, live readings, and trends.
- **Alert handling** — For Patients enrolled in [Signals](/signals), Ovok forwards eligible vital-sign readings according to the documented forwarding behavior; resulting decisions are surfaced through Ovok.

Your team builds the medical application. Ovok provides the backend APIs and services behind it.

## How the pieces fit together

```mermaid
flowchart LR
  devices[Supported devices] -->|Measurements| ovok[Ovok FHIR layer]
  ovok -->|Vital-sign data| signals[Actimi Signals]
  signals -->|Alert decisions| ovok
  ovok -->|FHIR data and decisions| app[Your app]
```

For Patients enrolled in Signals, Ovok stores connected-device data as FHIR resources and forwards eligible vital-sign readings according to the documented Signals forwarding behavior. Do not infer which measurements are forwarded; check [Signals](/signals) and [Data Ingestion](/data-ingestion). Non-clinical products can opt out.

## Get Started

Start with your data, explore the RPM App, then build the application your product needs.

<ol className="get-started-grid" aria-label="Get started with Ovok">
  <li className="get-started-card">
    <p className="get-started-step">01 · Create</p>
    <h3>Register a project</h3>
    <p>Create a project as the home for your patients, devices, and monitoring data.</p>
    <div className="get-started-optional">
      <span>Optional</span>
      <p>Import sample data to explore the workflows.</p>
    </div>
    <a className="get-started-action" href="https://ovok.com/register">
      Register a project <span aria-hidden="true">→</span>
    </a>
  </li>
  <li className="get-started-card">
    <p className="get-started-step">02 · Explore</p>
    <h3>Use the RPM App</h3>
    <p>Log in to the out-of-the-box RPM experience and explore how care workflows come together.</p>
  </li>
  <li className="get-started-card">
    <p className="get-started-step">03 · Build</p>
    <h3>Build your own application</h3>
    <p>Use Ovok APIs to shape the patient and clinician experience around your product.</p>
  </li>
</ol>

## Plan your Workflows

Start with the care journey: who uses the app, which measurements they record or review, and what should happen after a reading arrives. Ovok’s SDKs help carry that workflow from the data model into each application.

### [`@ovok/core`](/web-sdk)

Use [`@ovok/core`](/web-sdk) to connect your application to Ovok. It provides a client and shared helpers for authentication, FHIR resources, measurements, and saving observations. Keep measurement logic consistent while your app works with Ovok APIs.

### [`@ovok/native`](/native-sdk)

Use [`@ovok/native`](/native-sdk) to build React Native experiences. Its components and modules support sign-in, measurement capture, patient diaries, Bluetooth device workflows, and data synchronization.

### A practical starting point

1. Map the journey from sign-in to measurement review.
2. Define the FHIR data your app needs and the actions each reading should support.
3. Use [`@ovok/core`](/web-sdk) for Ovok data and API operations; add [`@ovok/native`](/native-sdk) for mobile screens and device workflows.

## Build On Ovok

Build the digital health experience your product needs on a shared FHIR foundation. Ovok can support different kinds of applications, from condition-focused remote monitoring for CHF and type 2 diabetes to medication reminders and whole-person wellness. Pair patient-facing mobile experiences with clinician dashboards, and shape the workflows around your service.

Use [`@ovok/native`](/native-sdk) for React Native experiences and [`@ovok/core`](/web-sdk) for shared Ovok API and data workflows. Start with the walkthroughs, then adapt the patterns to your product:

- [Guides](/guides) — Explore step-by-step guidance for planning and building with Ovok.
- [Example guides](/guides#example-guides) — Follow complete app examples for remote monitoring, medication reminders, diabetes care, and wellness.

## Reference Material

Use the official HL7 FHIR specification to look up resources and data patterns, then explore the Ovok guides for examples of applying them in an application.

- [HL7 FHIR documentation](https://hl7.org/fhir/) — The official FHIR specification and its published resources.
- [Ovok Guides](/guides) — Practical walkthroughs for building patient and clinician experiences.
