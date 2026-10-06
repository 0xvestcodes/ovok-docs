---
title: Data ingestion
sidebar_label: Data ingestion
description: "Send device and connected-system data into Ovok through the OVOK IoT Service."
---

# Ingesting data into Ovok

Device and connected-system data enters Ovok through the **OVOK IoT Service** at `iot.ovok.com`. The service uses mutual TLS (mTLS) to protect the connection.

The Ovok team will help you set up the service and coordinate the connection for your project.

## Data path

1. A connected device or system sends data through the OVOK IoT Service.
2. Ovok associates and stores the data in your project as FHIR resources.
3. Your application reads the data through Ovok APIs. For Patients enrolled in Signals, Ovok also forwards eligible vital-sign readings according to the documented Signals forwarding behavior. Do not infer which measurements are forwarded; check the [Signals documentation](/signals) and the [IoT service details](/data-ingestion/ovok-iot-service).

## Get set up

Start with the [OVOK IoT Service](/data-ingestion/ovok-iot-service) page, then contact your Ovok team to plan and complete the setup. They will guide the connection requirements and help configure the service for your project.
