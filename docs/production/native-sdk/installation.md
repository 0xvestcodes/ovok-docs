---
title: Installation and setup
description: Compatibility route for the complete native setup guide
sidebar_position: 3
---

# Installation and setup

The full, current setup instructions live in
[Installation and native setup](/native-sdk/guide/installation). That guide is the source of
truth for:

- the Expo SDK 57 / React Native 0.86.3 compatibility baseline;
- peer dependencies and native config plugins;
- iOS Bluetooth, HealthKit, Apple Sign-In, and background requirements;
- Android Bluetooth, foreground service, Health Connect, and notification permissions;
- native runtime polyfill initialization;
- native build and verification steps.

After setup, use [App shell and providers](/native-sdk/guide/app-shell) before adding screens.
Do not use the old @ovok/mobile package name or a bare native Provider.
