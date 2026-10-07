---
title: Build a Blood Pressure RPM App with Ovok in 30 Minutes
slug: /guides/chf-remote-monitoring
sidebar_label: Blood Pressure RPM
description: A hands-on Expo and React Native tutorial for patient sign-in, Bluetooth blood-pressure and weight readings, and saving measurements through Ovok.
---

# Build a Blood Pressure RPM App with Ovok in 30 Minutes

Build a patient-facing remote monitoring app in ten small, runnable steps. You will use Expo, React Native, <code>@ovok/native</code>, and <code>@ovok/core</code> to sign a patient in, pair two supported devices, save their measurements, and show recent readings.

The tutorial targets the Ovok sandbox. It assumes you have a supported Viatom BP2 monitor and Viatom F4 / Lepu LeScale available for the Bluetooth steps. You can still build the screens without hardware, then use clearly marked test fixtures that never write to a patient record.

Thirty minutes is a goal for a developer who already has Expo, a sandbox project, and the devices ready. Native build setup, project access, device pairing, and clinical review can take longer.

## What you will have

By the end, the app will:

- register and sign in a patient with Ovok's native authentication forms;
- discover and pair the Viatom BP2 and Viatom F4 / LeScale;
- receive normalized blood-pressure, ECG, heart-rate, and body-weight readings;
- write blood pressure, ECG, and weight as Ovok measurements and read them back;
- show connection, loading, empty, success, and error states;
- let the patient manage paired devices, profile details, language, and sign-out.

The BP2 provides blood-pressure readings and ECG recordings; some results also include heart rate. The F4 / LeScale provides body weight. The app stores all three measurement types and displays ECG samples as a waveform. The waveform and any device-reported label are source data, not a diagnosis or clinical interpretation.

## Tutorial map

1. [Create the React Native app](/guides/chf-remote-monitoring/create-the-react-native-app)
2. [Create and configure the Ovok project](/guides/chf-remote-monitoring/create-and-configure-the-ovok-project)
3. [Configure localisation](/guides/chf-remote-monitoring/configure-localisation)
4. [Choose connected devices](/guides/chf-remote-monitoring/choose-connected-devices)
5. [Initialise Ovok and Bluetooth](/guides/chf-remote-monitoring/initialise-ovok-and-bluetooth)
6. [Build onboarding and authentication](/guides/chf-remote-monitoring/build-onboarding-and-authentication)
7. [Build the measurement screen](/guides/chf-remote-monitoring/build-the-measurement-screen)
8. [Build the Devices section](/guides/chf-remote-monitoring/build-the-devices-section)
9. [Build Settings](/guides/chf-remote-monitoring/build-settings)
10. [Complete localisation](/guides/chf-remote-monitoring/complete-localisation)

## Reference pages

Keep these references beside the tutorial as you work:

- [Native SDK installation and app shell](/native-sdk/guide/installation) · [App shell and providers](/native-sdk/guide/app-shell)
- [Native authentication](/native-sdk/guide/authentication) · [Bluetooth](/native-sdk/guide/bluetooth)
- [Supported-device catalog](/native-sdk/guide/device-catalog) · [Bluetooth device catalog reference](/native-sdk/components/bt-management/supported-devices/)
- [Core client configuration](/web-sdk/core/client-configuration) · [Authentication](/web-sdk/core/authentication)
- [Measurements and health data](/web-sdk/core/measurements-and-health-data) · [useObservations](/web-sdk/core/hooks/use-observations) · [useSaveMeasurement](/web-sdk/core/hooks/use-save-measurement)
- [Project setup](/authentication/project-setup) · [Access policies](/access-policies) · [Settings and features](/settings-and-features)

Each step includes the work for that point in the build, the expected result, troubleshooting, and a link forward. The app code builds cumulatively: use the same project and file paths throughout.

## What we are building

A small patient app with four areas: onboarding, measurements, devices, and settings. Ovok provides the account, project-scoped FHIR data, and typed measurement client. The native SDK provides the patient authentication UI and Bluetooth device runtime. Your app owns navigation, device instructions, patient experience, and feedback when an operation fails.

## What you should already have

- Node.js and a package manager supported by your Expo project.
- Xcode for iOS builds or Android Studio for Android builds.
- Access to an Ovok sandbox project, configured in step 2.
- The Viatom BP2 and F4 / LeScale for hardware testing, if available.

## Expected final flow

The phone discovers a device through Bluetooth. The device produces a reading; the native SDK normalizes it. Your app associates the blood-pressure, ECG, or weight reading with the authenticated Patient and calls <code>OvokClient.saveMeasurement()</code>. Ovok stores the generated FHIR Observation resources. The app refreshes <code>useObservations()</code> and renders the server-backed values, including a waveform for ECG.

The app does not calculate a clinical interpretation or set alert thresholds. Define care pathways and escalation with the clinical team responsible for the service.

## Troubleshooting

- **The app takes longer than 30 minutes:** the time target excludes native toolchain setup, sandbox access approval, physical device availability, and clinical/legal review.
- **A reference route has changed:** start from the current Native SDK or React SDK reference linked above and follow the current API reference.
- **A production workflow needs more than this example:** keep this tutorial's sandbox credentials, measurements, and app configuration separate from a production project.

## Next step

Start with [step 1: create the React Native app](/guides/chf-remote-monitoring/create-the-react-native-app).
