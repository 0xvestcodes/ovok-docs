---
title: Guides
slug: /guides
sidebar_label: Guides
description: Step-by-step guides for building with OVOK.
---

# Step by step: build your own apps on Ovok

Use these walkthroughs to turn a care idea into a patient and clinician experience on Ovok. Each guide starts with a product workflow, then maps it to project setup, mobile screens, FHIR data, device readings, and the clinician view. Use `@ovok/native` for React Native experiences and `@ovok/core` for shared Ovok API and data workflows.

## Example guides

<div className="guides-grid">
  <a className="guide-card" href="/guides/chf-remote-monitoring">
    <span className="guide-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24"><path d="M20.8 8.6c0 5.4-8.8 11-8.8 11s-8.8-5.6-8.8-11A4.6 4.6 0 0 1 12 6.2a4.6 4.6 0 0 1 8.8 2.4Z"/><path d="M4.5 12h4l2-3.5 3.2 7 2-3.5h3.8"/></svg>
    </span>
    <span className="guide-card-content">
      <strong>CHF remote monitoring</strong>
      <span>A mobile app, connected blood pressure and weight readings, and a clinician dashboard.</span>
      <span className="guide-card-link">Open guide <span aria-hidden="true">→</span></span>
    </span>
  </a>
  <a className="guide-card" href="/guides/medication-reminder">
    <span className="guide-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24"><path d="m4.9 14.9 5.7-5.7a4.3 4.3 0 0 1 6.1 6.1L11 20.9a4.3 4.3 0 0 1-6.1-6.1Z"/><path d="m8.2 11.6 6.1 6.1"/><path d="M15.5 3.5v5M13 6h5"/></svg>
    </span>
    <span className="guide-card-content">
      <strong>Medication reminders</strong>
      <span>Turn an approved medication plan into clear reminders and adherence check-ins.</span>
      <span className="guide-card-link">Open guide <span aria-hidden="true">→</span></span>
    </span>
  </a>
  <a className="guide-card" href="/guides/type-2-diabetes">
    <span className="guide-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24"><path d="M12 3.2s6.4 7.1 6.4 11.2a6.4 6.4 0 0 1-12.8 0C5.6 10.3 12 3.2 12 3.2Z"/><path d="M9.2 15.1a2.9 2.9 0 0 0 2.9 2.9"/></svg>
    </span>
    <span className="guide-card-content">
      <strong>Type 2 diabetes management</strong>
      <span>Bring glucose and weight readings into one patient and clinician workflow.</span>
      <span className="guide-card-link">Open guide <span aria-hidden="true">→</span></span>
    </span>
  </a>
  <a className="guide-card" href="/guides/whole-person-wellness">
    <span className="guide-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24"><path d="M19.5 4.5C11 4.2 5 6.7 5 12.5a6 6 0 0 0 6 6c5.8 0 8.3-6 8.5-14Z"/><path d="M4 20c2.7-4.1 6.1-7 11.2-9.8"/></svg>
    </span>
    <span className="guide-card-content">
      <strong>Whole-person wellness</strong>
      <span>Connect sleep, movement, nutrition, stress, and recovery with a human coach.</span>
      <span className="guide-card-link">Open guide <span aria-hidden="true">→</span></span>
    </span>
  </a>
</div>

## A shared foundation

Each example follows the same foundation: create a project, shape the patient workflow, build the app with the SDKs, store clinical data as FHIR resources, and give care teams a clear view of the information they need. For Patients enrolled in [Signals](/signals), Ovok forwards eligible vital-sign readings according to the documented forwarding behavior and surfaces the resulting decisions. Do not infer which measurements are forwarded; check [Data Ingestion](/data-ingestion). Non-clinical products can opt out.

These are implementation guides, not clinical protocols. Set thresholds, care pathways, and escalation rules with the responsible clinical team before using them with patients.
