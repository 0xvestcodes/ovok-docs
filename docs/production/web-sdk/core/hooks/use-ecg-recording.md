# useEcgRecording

Use `useEcgRecording()` to load ECG observations and expose a mapped ECG recording alongside the query state in a React component.

## Before you use it

Render the component below `OvokProvider` and keep it in a client-side React component. The hook uses the configured client to search ECG observations.

## Input

| Input | Required | What it does |
| --- | --- | --- |
| `id` | No | Narrows the fetched ECG observations to the observation with this ID and related observations whose IDs begin with this ID followed by a hyphen. |

The hook does not accept patient or date filters. The optional ID is applied to observations after the ECG search. When a screen needs patient or period filters, use [useObservations](use-observations.md) with the ECG measurement category.

## Return value

| Field | Meaning |
| --- | --- |
| `recording` | The first ECG measurement mapped from the matching observations, or `undefined` when none can be mapped. It can include optional heart rate, waveform points, diagnostic result, duration, and recorded time. |
| `measurements` | The raw observation resources from the ECG search. Despite the field name, this is not the mapped ECG measurement. |
| `loading` | The search loading state. |
| `error` | The search error, when one occurs. |

The hook does not return a separate `observations` field. Use `measurements` for the underlying observation list and `recording` for the mapped ECG result.

## How the ID filter works

An ECG recording may be represented by a main observation and related observations. With no `id`, the hook maps from all ECG observations returned by the search. With an `id`, it keeps the exact matching observation and the related observations identified by the ID prefix, then maps those into a recording.

The hook returns one mapped recording. If the selected observations do not produce a recording, `recording` is `undefined`; render that state separately from loading and error states.

## Clinical workflow

This hook assembles data for an ECG experience. It does not interpret the recording or determine clinical significance. Agree on interpretation, thresholds, and follow-up with the responsible clinical team.

## Example

Pass an observation ID when the screen should show one recording. Without an ID, the hook maps the ECG observations returned by the search:

```tsx
import { useEcgRecording } from '@ovok/core';

export function EcgSummary({ observationId }: { observationId?: string }) {
  const { recording, loading, error } = useEcgRecording(observationId);

  if (loading) return <p>Loading ECG…</p>;
  if (error) return <p role="alert">{error.message}</p>;
  if (!recording) return <p>No ECG recording found.</p>;

  return <p>Recorded heart rate: {recording.heartRate ?? 'Unavailable'}</p>;
}
```

## Related pages

- [React applications](../react-applications.md)
- [useObservations](use-observations.md)
- [useSaveMeasurement](use-save-measurement.md)
