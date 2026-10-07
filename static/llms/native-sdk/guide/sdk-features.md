---
title: Reusable SDK features
sidebar_position: 8
---

# Reusable SDK features

The SDK exposes integration primitives and optional composition UI, not an application
workflow. A host can enable one supported device, register a custom device, or use the
complete catalog. Patient selection, authentication, server upload, storage,
notifications, and navigation remain host decisions; the optional `ui` module provides
themeable flows that accept the host's theme and primitive slots.

## Feature guides and API references

Use the guide to integrate a feature, then use its reference pages for component props,
types, and exported symbols.

| Feature | Guide | Reference |
| --- | --- | --- |
| Authentication | [Authentication](/native-sdk/guide/authentication) | [Auth components](/native-sdk/components/auth) |
| Bluetooth measurements | [Bluetooth](/native-sdk/guide/bluetooth) | [Bluetooth management](/native-sdk/components/bt-management) · [Device catalog](/native-sdk/components/bt-device) |
| HealthKit and Health Connect | [Health data](/native-sdk/guide/health-data) | [Data sync](/native-sdk/components/data-sync) |
| Background delivery | [Background sync](/native-sdk/guide/background-sync) | [Background sync API](/native-sdk/components/background-sync) |
| App UI | [App UI guide](/native-sdk/guide/ui-modules) | [UI components](/native-sdk/components/ui) |
| Reusable task flows | [Reusable flows](/native-sdk/guide/reusable-flows) | [Flow components](/native-sdk/components/ui/reusable-flows) |
| Device catalog and manuals | [Device catalog](/native-sdk/guide/device-catalog) | [Device UI](/native-sdk/components/bt-device) · [Manuals](/native-sdk/components/bt-device-instructions) |
| Guided breathing | [Breathing exercises](/native-sdk/guide/breathing-exercises) | [Breathing components](/native-sdk/components/breathing-exercise) |
| Content | [Content components](/native-sdk/guide/content) | [Cards, lists, and Composition detail](/native-sdk/components/content) |
| CMS content and translations | [CMS](/native-sdk/guide/cms) | [CMS hooks](/native-sdk/components/cms) |
| Diary cards | [Diary](/native-sdk/guide/diary) | [Diary components](/native-sdk/components/diary) |
| Journal prompts and entries | [Journal](/native-sdk/guide/journal) | [Journal components](/native-sdk/components/journal) |
| Language selection | [Language switcher](/native-sdk/guide/language-switcher) | [Switcher components and hook](/native-sdk/components/language-switcher) |
| Measurement lists | [Measurements](/native-sdk/guide/measurements) | [Measurement components](/native-sdk/components/measurement) |
| Observation detail | [Observation details](/native-sdk/guide/observation-details) | [Observation detail components](/native-sdk/components/observation-detail) |
| Patient presentation | [Patient UI](/native-sdk/guide/patient-ui) | [Patient components](/native-sdk/components/patient) |
| PDF rendering | [PDF viewer](/native-sdk/guide/pdf-viewer) | [PDFViewer](/native-sdk/components/pdf) |
| Selection sheets | [Picker sheets](/native-sdk/guide/picker-sheet) | [PickerSheet and WheelPicker](/native-sdk/components/picker-sheet) |
| Progress indicators | [Progress bars](/native-sdk/guide/progress-bar) · [Progress ring](/native-sdk/guide/progress-ring) | [ProgressBar](/native-sdk/components/progress-bar) · [ProgressRing](/native-sdk/components/progress-ring) |
| FHIR questionnaires | [Questionnaire forms](/native-sdk/guide/questionnaire-forms) | [Form and advanced API](/native-sdk/components/questionnaire-response-form) |
| Settings screens | [Settings](/native-sdk/guide/settings) | [Setting components](/native-sdk/components/setting) |
| Real-time events | [Real-time sockets](/native-sdk/guide/realtime-sockets) | [Socket provider and hooks](/native-sdk/components/socket) |
| In-screen tabs | [Tabs](/native-sdk/guide/tabs) | [Tab components and provider](/native-sdk/components/tab) |
| Measurement tiles | [Tiles](/native-sdk/guide/tiles) | [Tile components](/native-sdk/components/tile) |
| Ovok-hosted images | [Images](/native-sdk/guide/images) | [OptimizedImage](/native-sdk/components/optimized-image) |
| Form and UI helpers | [SDK helpers](/native-sdk/guide/helpers) | [Helpers](/native-sdk/components/helpers) |
| Logs and telemetry | [Observability](/native-sdk/guide/observability) | [Logging](/native-sdk/components/helpers/logging) · [Telemetry](/native-sdk/components/helpers/telemetry) |
| Providers, polyfills, and theme | [App shell](/native-sdk/guide/app-shell) | [Polyfills](/native-sdk/components/polyfills) · [Theme](/native-sdk/components/theme) |
| Public imports and types | [Public API map](/native-sdk/guide/public-api) | Generated package and module export table |

## Bluetooth hooks

Render these hooks below `BTProvider`:

```tsx
const { state, requestPermission } = useBluetoothState({ bleManager });
const { devices } = useNearbyDevices();
const { paired, pair, forget } = usePairedDevices({ storage });
const connection = useDeviceConnection(devices[0]?.id);
const { measurements } = useMeasurements(onResult, {
  policy: "first-reading-per-kind-per-connection",
});
```

`useBluetoothState` reports `on`, `off`, `unauthorized`, or `unsupported`. The device,
connection, and measurement hooks expose SDK events without prescribing how a host
renders or uploads them. `usePairedDevices` requires an app-supplied storage adapter;
the SDK does not assume an account, patient, or storage key.

`resultPolicies` can be supplied to `BTProvider` per device. Available policies are
`all`, `daily-totals-only`, and `first-reading-per-kind-per-connection`; each device
can also override the policy by `MeasurementTypeKey` through `byMeasurement`.
Connection events include pairing, bonded, history-download progress, and standard
battery level. History-download progress is emitted once per accepted history reading;
`progress.total` is currently omitted, so consumers should treat `progress.current`
as a delivered-reading count rather than a percentage denominator.

Every delivered result has a stable, enumerable `id` (non-writable at runtime). Object spreads and
JSON serialization include it. A device history record sent again receives the same
identity when its device identity and measurement payload are unchanged; use it as an
idempotency key for retried persistence or uploads.

## Background sync and storage

`useBackgroundSync` exposes `enabled`, `setEnabled`, and the states `on`, `off`,
`restricted`, and `blocked`. It toggles the manager's scan policy; it does not itself
run the result queue or schedule uploads. Supply `canEnable` and `onEnabledChange`
when the host has additional platform policy. `BTProvider.backgroundSync` and its
`BackgroundSyncCoordinator` persist before delivery and retry failed deliveries; the
queue passes `queuedAt`, `attempt`, `queueId`, and the stable result `id` to the host
callback.

For credentials needed by a background relaunch, use
`createBackgroundSafeClientStorage` with an injected SecureStore-compatible adapter.
The exported `BackgroundSafeSecureStore`, `BackgroundSafeStorageOptions`, and
`BackgroundSafeClientStorage` types describe that boundary. Reads that fail before
first unlock never delete the stored value; call `reload` after unlock and retry.
The adapter does not own authentication or choose a host key. Test the supplied
adapter on each target OS: `keychainAccessible` is the numeric
`SecureStore.AFTER_FIRST_UNLOCK` value (the default is `0`), and secure-store writes
can still fail before native keychain setup or first unlock. On iOS, the current
`expo-secure-store` integration can reject the adapter's `AFTER_FIRST_UNLOCK` write
options, so writes may throw instead of becoming background-safe; verify that the
installed native version accepts the adapter's option shape before relying on writes
for a background relaunch. Surface write failures and provide a host-owned retry path.

The public boundary is intentionally small and app-owned:

```ts
interface BackgroundSafeSecureStore {
  getItemAsync(key: string, options?: Record<string, unknown>): Promise<string | null>;
  setItemAsync(key: string, value: string, options?: Record<string, unknown>): Promise<void>;
  deleteItemAsync?(key: string, options?: Record<string, unknown>): Promise<void>;
}

interface BackgroundSafeStorageOptions {
  secureStore: BackgroundSafeSecureStore;
  keyListKey?: string;
  keychainService?: string;
  keychainAccessible?: number;
}

interface BackgroundSafeClientStorage {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  removeItem(key: string): Promise<void>;
  clear(): Promise<void>;
  reload(): Promise<void>;
}
```

## Health import

`useHealthImport` accepts a host-provided adapter for status and authorization. Its
`getStatus(type)` result is one of `authorized`, `shouldRequest`, `refused`, or
`unsupported`; `request(types, background)` receives the complete requested type list
and the hook-level background flag. The generic hook has no per-type `backgroundAccess`
field. Platform-specific Android background permission status belongs to
`DataSync.AndroidHealthConnectAuthorizationProvider`.

## Expo native setup

The optional `@ovok/native` config plugin only adds capabilities explicitly enabled by
the host:

```js
module.exports = [
  ["@ovok/native", {
    bluetooth: { background: true },
    healthKit: true,
    healthConnect: true,
    backgroundSync: true,
    notifications: false,
  }],
];
```

The plugin does not add the `expo-notifications` plugin unless `notifications: true`.
`bluetooth.background` enables iOS background-central configuration, while
`backgroundSync` enables the Android background service path. With `healthConnect:
true`, a truthy `backgroundSync` value also enables scheduled Health Connect work.
Inspect the merged native project. Native modules still require a development build;
Expo Go cannot load them.

## Test kit

`createFakeBleManager` and `replayRecordedFrames` allow scan, parser, policy, and hook
tests to run without a peripheral. Apps can keep their own recorded fixture registry
with `defineRecordedDeviceFrames` and replay only the devices they support.

## Error contract

Native failures can be normalized with `toBluetoothError`. The stable
`BluetoothErrorCode` is separate from the original error and optional translation key.
Existing measurement translation-key errors remain compatible with earlier callbacks.

## Release policy

Behavior changes, new hooks, result identity changes, queue semantics, and native setup
changes are minor-release work. Patch releases are reserved for fixes that do not
change runtime behavior. A release that raises the required `@ovok/core` range must
release core first, then update the native peer range and package version.
