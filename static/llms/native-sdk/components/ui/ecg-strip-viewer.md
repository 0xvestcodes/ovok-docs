---
title: EcgStripViewer
description: Render app-provided ECG samples as a paged, scrollable waveform strip.
---

# EcgStripViewer

`EcgStripViewer` renders chronological ECG samples in a scrollable strip with page controls. Pass the samples in millivolts and the sampling rate in samples per second. It is a presentation component; your app extracts and validates the ECG data before rendering.

Import it from `@ovok/native/ui`.

~~~tsx
import { EcgStripViewer } from "@ovok/native/ui";

<EcgStripViewer
  samples={recording.samplesMv}
  sampleRate={recording.sampleRate}
  pageDurationSeconds={10}
  onPageChange={(page, pageCount) => {
    setVisiblePage({ page, pageCount });
  }}
/>;
~~~

## Props

| Prop | Default | Purpose |
| --- | --- | --- |
| `samples` | — | Read-only chronological ECG samples in millivolts. |
| `sampleRate` | — | Samples per second. |
| `speed` | 25 mm/s | Paper speed used to lay out the trace. |
| `gain` | 10 mm/mV | Vertical gain for the trace. |
| `pageDurationSeconds` | 30 | Duration shown on each page. |
| `initialPage` | 0 | Zero-based page to show initially. |
| `onPageChange` | — | Called with the zero-based page index and total page count. |
| `theme` and `slots` | — | Shared `OvokUiProps` theme and primitive overrides. |
| `testID` | — | Identifier for the viewer and its horizontal scroll view. |

The viewer resets its page to `initialPage` when the samples, sample rate, page duration, or page count changes. It downsamples each SVG trace to at most 5,000 points to bound rendering work.

The component does not parse a Bluetooth result, diagnose a rhythm, or validate sample units. Keep data decoding and clinical interpretation in app and clinical code; pass a prepared sample array to the viewer.

See the [Bluetooth guide](/native-sdk/guide/bluetooth) for measurement delivery and the [App UI guide](/native-sdk/guide/ui-modules) for shared theme and slot behavior.
