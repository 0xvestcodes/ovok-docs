---
title: Get started
description: Install @ovok/native and bring up a native Ovok application.
---

# Get started

This guide sets up the SDK in an Expo or React Native application. The examples use the sandbox API; keep environment URLs and client identifiers in your app’s configuration rather than in source control.

## 1. Install the SDK

```bash
npm install @ovok/native @ovok/core
```

Install the peer packages for the native features you import. Use `npx expo install` for Expo-managed dependencies so Expo selects compatible versions. The root entry covers shared UI, authentication, and Bluetooth management; optional features such as Health data, PDF, and background services have dedicated subpath imports. See the [API map](./public-api.mdx).

## 2. Build a native development client

`@ovok/native` uses native modules and cannot run those integrations in stock Expo Go. Configure only the plugins and permissions needed by your app, then build the native projects:

```bash
npx expo prebuild
npx expo run:ios
npx expo run:android
```

Rebuild the development client after adding a native dependency or changing its config plugin. Review generated entitlements and Android permissions before shipping.

## 3. Create the Ovok client

```tsx
import { OvokClient, OvokProvider } from '@ovok/core';
import { ExpoClientStorage, initializeOvokNativeRuntime } from '@ovok/native';
import type { PropsWithChildren } from 'react';

initializeOvokNativeRuntime();

const client = new OvokClient({
  baseUrl: 'https://api.sandbox.ovok.com',
  fhirUrlPath: '/fhir',
  storage: new ExpoClientStorage(),
});

export function AppProviders({ children }: PropsWithChildren) {
  return <OvokProvider client={client}>{children}</OvokProvider>;
}
```

The client and provider come from `@ovok/core`; `ExpoClientStorage` is a native storage adapter. See the [`@ovok/core` guide](https://docs.ovok.com/web-sdk) for client options and backend APIs, and [App shell](./app-shell.mdx) for the full provider order.

## 4. Add a screen

For example, compose the sign-in form from the native package:

```tsx
import { SignIn } from '@ovok/native';

export function LoginScreen() {
  return (
    <SignIn>
      <SignIn.Header>
        <SignIn.Header.Title />
      </SignIn.Header>
      <SignIn.EmailForm
        loginType="Patient"
        tenantCode={process.env.EXPO_PUBLIC_TENANT_CODE}
        onSuccess={handleAuthenticated}
        onError={handleSignInError}
      >
        <SignIn.EmailForm.Inputs />
        <SignIn.EmailForm.SigninButton />
      </SignIn.EmailForm>
    </SignIn>
  );
}
```

The host app owns the success navigation and error presentation. Review [authentication](./authentication.mdx) before enabling registration or social sign-in.

## 5. Test on a device

Use a physical iOS or Android device for Bluetooth and health-platform flows. Test permission denial, app restart, sign-out, and loss of connectivity as well as the happy path. Platform permissions and background scheduling are controlled by the operating system; a successful build alone does not confirm those flows.
