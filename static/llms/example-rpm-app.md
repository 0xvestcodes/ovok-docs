---
title: Run the example RPM app from scratch
slug: /example-rpm-app
sidebar_label: Example RPM App
description: Clone and run Ovok Care, explore its local demo, and connect it to an authorized Ovok sandbox patient account.
---

# Run the example RPM app from scratch

[Ovok Care](https://github.com/Ovok-Dev/rpm-mobile-app) is a runnable React Native example for the Ovok SDK. This guide takes you from a fresh checkout to the app running in an iOS simulator, then explains the optional setup for signing in to an Ovok sandbox and connecting real devices.

The app opens in **Demo** mode. Its example readings are synthetic, stay on the phone, and are never uploaded to a patient account. You do not need an Ovok account to run the demo.

## What you need

For the documented iOS simulator path, have:

- macOS with Node.js 24 or later;
- Xcode with an iOS simulator installed;
- CocoaPods available in your development environment;
- Git and npm.

The repository uses Expo SDK 57 and React Native 0.86. Its lockfile records the package versions used by the app. Use the checked-in lockfile with `npm ci`; do not install a separate Expo or React Native version globally.

The app includes native Bluetooth dependencies, so run it as an Expo development build. **Expo Go is not sufficient.** A simulator can run the demo screens, but Bluetooth pairing requires a physical phone.

## 1. Clone the app and install dependencies

Open a terminal and run:

```sh
git clone https://github.com/Ovok-Dev/rpm-mobile-app.git
cd rpm-mobile-app
npm ci
```

`npm ci` installs the exact dependency tree from `package-lock.json`. If installation fails, check the Node.js version first, then remove `node_modules` and run `npm ci` again. Keep the lockfile; do not replace this step with `npm install` when following the example as published.

**Explore the source:** [package.json](https://github.com/Ovok-Dev/rpm-mobile-app/blob/dev/package.json) lists the scripts and pinned dependencies; [app.config.ts](https://github.com/Ovok-Dev/rpm-mobile-app/blob/dev/app.config.ts) declares the native app and Bluetooth configuration.

## 2. Build and launch the iOS app

Start the native development build:

```sh
npm run ios
```

Choose an installed iPhone simulator when prompted. On the first run, Expo generates the native iOS project, installs its native dependencies, builds the app, and starts Metro. The initial native build takes longer than later JavaScript refreshes.

For subsequent development sessions, start Metro with:

```sh
npm start
```

Open the installed **Ovok Care** development app in the simulator. When Metro is already using its default port, the README documents using another port for the native run, for example:

```sh
npx expo run:ios --port 8091
```

**Explore the source:** [App.tsx](https://github.com/Ovok-Dev/rpm-mobile-app/blob/dev/App.tsx) assembles the app providers and four tabs; [app.config.ts](https://github.com/Ovok-Dev/rpm-mobile-app/blob/dev/app.config.ts) supplies Expo's native configuration.

## 3. Explore Demo mode

The app has four tabs:

| Tab | Try it |
| --- | --- |
| **Home** | Record the synthetic ECG, enter a demo weight, and complete the short daily check-in. |
| **Diary** | Review the example readings, weight trend, ECG trace, and answers. |
| **Support** | Find device instructions and measurement troubleshooting. |
| **Settings** | Switch appearance, reset demo history, or open the patient sign-in form. |

The app seeds synthetic history so the diary is useful immediately. Demo records are stored separately from patient records, and the upload boundary rejects demo entries. Completing the demo does not create a patient, authenticate you, or send data to Ovok.

**Explore the source:** [Home.tsx](https://github.com/Ovok-Dev/rpm-mobile-app/blob/dev/src/Home.tsx) and [Diary.tsx](https://github.com/Ovok-Dev/rpm-mobile-app/blob/dev/src/Diary.tsx) render the main experience; [model.ts](https://github.com/Ovok-Dev/rpm-mobile-app/blob/dev/src/model.ts), [care-store.tsx](https://github.com/Ovok-Dev/rpm-mobile-app/blob/dev/src/care-store.tsx), and [storage.ts](https://github.com/Ovok-Dev/rpm-mobile-app/blob/dev/src/storage.ts) define records, demo/patient separation, and local persistence.

## 4. Connect the app to a sandbox project (optional)

Skip this section if you only want to explore Demo mode. To sign in and save patient data, you need access to an Ovok sandbox project and an existing **Patient** account in that project's tenant.

### Configure the project in Ovok Console

An administrator should follow [project setup](/authentication/project-setup) and review [Access policies](/access-policies). For this example:

1. Confirm the project is in the sandbox environment and note its tenant code.
2. Enable patient sign-in with [`PATIENT_LOGIN_ENABLED`](/settings-and-features/settings/patient-login-enabled).
3. Give the Patient AccessPolicy only the patient-scoped access needed for this app's Patient, Observation, and QuestionnaireResponse operations.
4. Enable [`transaction-bundles`](/settings-and-features/features/transaction-bundles) if the project will save SDK measurements; preserve the other entries when updating the project's feature list because feature `PATCH` replaces the full list.
5. Create or obtain an authorized sandbox Patient account using the project's approved process.

The app contains a sign-in form, not a project admin screen or patient registration flow. A developer/Console account is not a substitute for a Patient account. Do not use a ClientApplication secret in this mobile app.

For the exact account and permission behavior, read [patient login](/authentication/patient-login), [patient registration](/authentication/patient-registration), and [the transaction-bundles feature](/settings-and-features/features/transaction-bundles).

### Set the app's public environment values

The app defaults to the sandbox API and the `public-example` tenant. A tenant code is an identifier; it does not grant access or provide a patient login. To set the values explicitly or use your own sandbox tenant, create a local environment file:

```sh
cp .env.example .env
```

Set:

```dotenv
EXPO_PUBLIC_OVOK_BASE_URL=https://api.sandbox.ovok.com
EXPO_PUBLIC_TENANT_CODE=your-sandbox-tenant-code
```

Keep the API URL and tenant in the same environment. The app configures the FHIR R4 path separately. Restart Metro after editing `.env` so Expo reloads the values.

Every `EXPO_PUBLIC_` value is included in the app bundle and can be read by its users. These settings are public configuration. Never put a client secret, admin token, patient password, or other credential in `.env`, source code, or a mobile build.

### Sign in and verify a sandbox save

In the app, open **Settings → Sign in to your project** and use the sandbox Patient account. If the account uses MFA, enter its verification code when prompted. Then complete a questionnaire and check that the same Patient has a QuestionnaireResponse in the sandbox. The app persists readings locally before upload; if a reading shows **Needs sync**, use **Retry sync** and confirm the save.

**Explore the source:** [ovok.ts](https://github.com/Ovok-Dev/rpm-mobile-app/blob/dev/src/ovok.ts) configures the `OvokClient` and saves Patient-scoped FHIR data; [Settings.tsx](https://github.com/Ovok-Dev/rpm-mobile-app/blob/dev/src/Settings.tsx) implements patient sign-in; [care-store.tsx](https://github.com/Ovok-Dev/rpm-mobile-app/blob/dev/src/care-store.tsx) handles local persistence and retryable sync states.

Signing in does not upload the synthetic demo diary. The example diary shows records captured on this phone; it is not a complete cross-device server-history view. Sync runs in the foreground, so this example does not provide background monitoring or emergency response.

## 5. Try Bluetooth devices (optional)

Bluetooth testing needs a physical phone with Bluetooth enabled and permission granted to Ovok Care. In **Settings → Devices**, discover and pair a supported device. The checked-in app accepts these SDK declarations:

| Device | App use |
| --- | --- |
| Viatom BP2 (`IntegratedDevices.BP2`) | ECG waveform and duration; heart rate may be included in the result. |
| Viatom F4 / LeScale (`IntegratedDevices.F4`) | Body weight in kilograms. |

Follow the [supported-device catalog](/native-sdk/guide/supported-devices) and the instructions supplied with the exact device model. The app does not interpret an ECG, establish a diagnosis, or set clinical alert thresholds. The three-question check-in is illustrative, not a validated clinical questionnaire.

**Explore the source:** [bluetooth.tsx](https://github.com/Ovok-Dev/rpm-mobile-app/blob/dev/src/bluetooth.tsx) sets up the SDK Bluetooth provider, device allowlist, pairing, and normalized result handling; [MeasurementSheet.tsx](https://github.com/Ovok-Dev/rpm-mobile-app/blob/dev/src/MeasurementSheet.tsx) guides a measurement; [device-readings.ts](https://github.com/Ovok-Dev/rpm-mobile-app/blob/dev/src/device-readings.ts) retains readings until local persistence succeeds; [Support.tsx](https://github.com/Ovok-Dev/rpm-mobile-app/blob/dev/src/Support.tsx) provides device instructions and troubleshooting.

## Troubleshooting

| What you see | What to check |
| --- | --- |
| The app does not build | Use Node.js 24 or later, install Xcode and CocoaPods, then rerun `npm ci` and `npm run ios`. |
| Expo Go cannot open the project | Install and launch the development build created by `npm run ios`; this app depends on native modules. |
| Bluetooth devices do not appear | Use a physical phone, enable Bluetooth, grant permission, and verify the exact model against the [device catalog](/native-sdk/guide/supported-devices). The simulator cannot pair with the devices. |
| Sign-in fails | Check that the API URL and tenant belong to the same sandbox, that the account is a Patient in that tenant, and that patient sign-in and the Patient AccessPolicy are configured. See [authentication troubleshooting](/authentication/troubleshooting). |
| A record says **Needs sync** | Check connectivity and Patient write access. Retry from the app; confirm the relevant project features and access policy with the administrator. |
| The app still uses the old tenant | Stop and restart Metro after changing `.env`. If native dependencies changed, rebuild the development app. |

## Where to go next

- Follow the [Blood Pressure RPM tutorial](/guides/chf-remote-monitoring) to build an app step by step with Ovok's native SDK, Bluetooth, authentication, and measurement APIs.
- Read [Native SDK installation](/native-sdk/guide/installation) and [Bluetooth](/native-sdk/guide/bluetooth) before adapting the device integration.
- Use the [FHIR R4 reference](/api/fhir/r4) and [Working With AI Agents](/working-with-ai-agents) when extending the example.
