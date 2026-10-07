---
title: Breathing exercises
description: Add the SDK's guided breathing exercise to a screen
sidebar_position: 12
---

# Breathing exercises

Use the breathing exercise module when a screen needs a timed inhale, hold, and
exhale sequence. The SDK provides the animation and timer; your app decides when to
start the exercise, what completion means, and whether to save the result.

## Render an exercise

```tsx
import { BreathingExercise } from "@ovok/native/breathing-exercise";

<BreathingExercise
  methods={[
    { type: "inhale", duration: 4 },
    { type: "hold", duration: 4 },
    { type: "exhale", duration: 6 },
  ]}
  repeat={4}
  onFinish={handleFinish}
/>
```

Durations are expressed in seconds. Keep the sequence and repeat count in the
screen's configuration so they can reflect the care plan or product experience.
Use `onFinish` to advance the screen or record completion; it does not persist a
clinical observation for you.

## Add controls around the animation

Use `BreathingExerciseProvider` and `useBreathingExercise` when the screen needs
custom start, pause, or reset controls around the SDK animation. Keep those controls
in the same provider subtree. If the built-in controls meet the need, use
`BreathingExercise` directly.

## References

- [BreathingExercise and its props](/native-sdk/components/breathing-exercise/breathing-exercise)
- [BreathingExerciseProvider](/native-sdk/components/breathing-exercise/breathing-exercise-provider)
- [useBreathingExercise](/native-sdk/components/breathing-exercise/use-breathing-exercise)
- [Types](/native-sdk/components/breathing-exercise/types)
