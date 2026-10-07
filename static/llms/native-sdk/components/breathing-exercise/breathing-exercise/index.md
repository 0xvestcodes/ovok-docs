# BreathingExercise Component

The `BreathingExercise` component is the main compound component that provides a complete guided breathing exercise experience. It serves as both a container and a context provider, offering flexible composition through its sub-components.

## Overview

`BreathingExercise` is designed as a compound component that wraps its children with `BreathingExerciseProvider` to provide breathing exercise state and functionality. It exposes various sub-components as static properties, allowing for flexible UI composition while maintaining a cohesive breathing exercise experience.

## Features

- **🧩 Compound Component Architecture**: Flexible composition with sub-components
- **🎯 Context Provider Integration**: Automatic state management setup
- **📊 Real-time Progress Tracking**: Live progress and timing updates
- **🎨 Synchronized Animation**: Lottie animation tied to breathing phases
- **🔄 Configurable Patterns**: Custom inhale-hold-exhale sequences
- **Accessibility boundary**: The component accepts host-provided accessibility
  props; add labels, live-region announcements, and any keyboard behavior in the app
- **🎭 Theming Integration**: React Native Paper theme support
- **⚡ Performance Optimized**: React Native Reanimated integration

## API Reference

### Props

```tsx
interface BreathingExerciseProps extends ViewProps {
  methods: BreathingPattern;
  repeat: number;
  onFinish?: () => void;
}

type BreathingPattern = [
  { type: "inhale"; duration: number },
  { type: "hold"; duration: number },
  { type: "exhale"; duration: number },
];
```

| Prop           | Type               | Required | Description                                     |
| -------------- | ------------------ | -------- | ----------------------------------------------- |
| `methods`      | `BreathingPattern` | ✅       | Array defining the breathing sequence           |
| `repeat`       | `number`           | ✅       | Number of times to repeat the breathing pattern |
| `onFinish`     | `() => void`       | ❌       | Callback when exercise completes                |
| `style`        | `ViewStyle`        | ❌       | Custom styling for the container                |
| `...viewProps` | `ViewProps`        | ❌       | Standard React Native View props                |

## Sub-Components

The `BreathingExercise` component provides the following sub-components as static properties:

### Display Components

- **`ProgressBar`**: Visual progress indicator for the entire exercise
- **`MethodName`**: Text display for the current breathing phase name
- **`RemainingTime`**: Countdown timer for the current phase
- **`MethodTypeIcon`**: Icon representing the current breathing phase

### Layout Components

- **`AnimationWrapper`**: Container for the breathing animation
- **`Animation`**: Lottie animation synchronized with breathing phases
- **`Info`**: Container for information display elements

## Basic Usage

### Simple Breathing Exercise

```tsx
import { BreathingExercise } from "@ovok/native/breathing-exercise";

export const SimpleBreathingSession = () => {
  return (
    <BreathingExercise
      methods={[
        { type: "inhale", duration: 4 },
        { type: "hold", duration: 4 },
        { type: "exhale", duration: 4 },
      ]}
      repeat={5}
      onFinish={() => console.log("Exercise completed!")}
    >
      <BreathingExercise.ProgressBar />

      <BreathingExercise.AnimationWrapper>
        <BreathingExercise.Animation />
      </BreathingExercise.AnimationWrapper>

      <BreathingExercise.Info>
        <BreathingExercise.MethodTypeIcon />
        <BreathingExercise.MethodName />
        <BreathingExercise.RemainingTime />
      </BreathingExercise.Info>
    </BreathingExercise>
  );
};
```

### Minimal Setup

```tsx
export const MinimalBreathingExercise = () => (
  <BreathingExercise
    methods={[
      { type: "inhale", duration: 3 },
      { type: "hold", duration: 2 },
      { type: "exhale", duration: 4 },
    ]}
    repeat={3}
  >
    <BreathingExercise.Animation />
    <BreathingExercise.MethodName />
  </BreathingExercise>
);
```

## Advanced Usage

### Custom Layout with Styling

```tsx
import { StyleSheet, View } from "react-native";
import { BreathingExercise } from "@ovok/native/breathing-exercise";

export const CustomBreathingLayout = () => {
  const handleCompletion = () => {
    // Navigate to success screen
    // Log analytics
    // Show completion message
  };

  return (
    <BreathingExercise
      methods={[
        { type: "inhale", duration: 4 },
        { type: "hold", duration: 7 },
        { type: "exhale", duration: 8 },
      ]}
      repeat={8}
      onFinish={handleCompletion}
      style={styles.container}
    >
      {/* Header with progress */}
      <View style={styles.header}>
        <BreathingExercise.ProgressBar style={styles.progressBar} />
      </View>

      {/* Main animation area */}
      <BreathingExercise.AnimationWrapper style={styles.animationContainer}>
        <BreathingExercise.Animation
          style={styles.animation}
          resizeMode="contain"
          loop={false}
        />
      </BreathingExercise.AnimationWrapper>

      {/* Bottom info panel */}
      <BreathingExercise.Info style={styles.infoPanel}>
        <View style={styles.iconRow}>
          <BreathingExercise.MethodTypeIcon size={56} />
        </View>

        <View style={styles.textContainer}>
          <BreathingExercise.MethodName
            variant="headlineLarge"
            style={styles.methodText}
          />
          <BreathingExercise.RemainingTime
            variant="bodyMedium"
            style={styles.timeText}
          />
        </View>
      </BreathingExercise.Info>
    </BreathingExercise>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  header: {
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
  },
  animationContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 32,
  },
  animation: {
    width: 300,
    height: 300,
  },
  infoPanel: {
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 32,
    backgroundColor: "white",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    gap: 20,
  },
  iconRow: {
    marginBottom: 8,
  },
  textContainer: {
    alignItems: "center",
    gap: 8,
  },
  methodText: {
    fontWeight: "600",
    textAlign: "center",
  },
  timeText: {
    opacity: 0.7,
    textAlign: "center",
  },
});
```

### Responsive Design

```tsx
import { useWindowDimensions } from "react-native";

export const ResponsiveBreathingExercise = () => {
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;
  const isTablet = width > 768;

  return (
    <BreathingExercise
      methods={[
        { type: "inhale", duration: 4 },
        { type: "hold", duration: 4 },
        { type: "exhale", duration: 6 },
      ]}
      repeat={5}
      style={[
        styles.container,
        isLandscape && styles.landscape,
        isTablet && styles.tablet,
      ]}
    >
      <BreathingExercise.ProgressBar style={styles.progressBar} />

      <View style={[styles.content, isLandscape && styles.contentLandscape]}>
        <BreathingExercise.AnimationWrapper
          style={[
            styles.animationWrapper,
            isTablet && styles.animationWrapperTablet,
          ]}
        >
          <BreathingExercise.Animation />
        </BreathingExercise.AnimationWrapper>

        <BreathingExercise.Info
          style={[styles.info, isLandscape && styles.infoLandscape]}
        >
          <BreathingExercise.MethodTypeIcon size={isTablet ? 64 : 48} />
          <BreathingExercise.MethodName
            variant={isTablet ? "headlineLarge" : "headlineMedium"}
          />
          <BreathingExercise.RemainingTime
            variant={isTablet ? "bodyLarge" : "bodyMedium"}
          />
        </BreathingExercise.Info>
      </View>
    </BreathingExercise>
  );
};
```

### Integration with State Management

```tsx
import { useAppContext } from "../context/app-context";

export const ConnectedBreathingExercise = () => {
  const { breathingSettings, updateUserStats, saveExerciseSession } =
    useAppContext();

  const handleFinish = React.useCallback(async () => {
    const session = {
      pattern: breathingSettings.preferredPattern,
      duration: breathingSettings.sessionDuration,
      completedAt: new Date(),
    };

    await saveExerciseSession(session);
    updateUserStats({
      sessionsCompleted: (prev) => prev + 1,
    });
  }, [breathingSettings, updateUserStats, saveExerciseSession]);

  return (
    <BreathingExercise
      methods={breathingSettings.preferredPattern}
      repeat={breathingSettings.cycles}
      onFinish={handleFinish}
    >
      {/* Components */}
    </BreathingExercise>
  );
};
```

## Sub-Component Details

### ProgressBar

Visual progress indicator showing exercise completion.

```tsx
<BreathingExercise.ProgressBar
  style={customProgressStyle}
  // Inherits all ProgressBar component props
/>
```

### Animation & AnimationWrapper

Lottie animation synchronized with breathing phases.

```tsx
<BreathingExercise.AnimationWrapper style={containerStyle}>
  <BreathingExercise.Animation
    style={animationStyle}
    resizeMode="contain"
    // Inherits LottieView props (except source)
  />
</BreathingExercise.AnimationWrapper>
```

### MethodTypeIcon

Icon representing the current breathing phase.

```tsx
<BreathingExercise.MethodTypeIcon
  size={48}
  style={iconStyle}
/>
```

### MethodName

Displays the translated name of the current breathing phase.

```tsx
<BreathingExercise.MethodName
  variant="headlineMedium"
  style={textStyle}
  // Inherits Text component props (except children)
/>
```

### RemainingTime

Shows countdown for the current breathing phase.

```tsx
<BreathingExercise.RemainingTime
  variant="bodyLarge"
  style={timeStyle}
  // Inherits Text component props (except children)
/>
```

### Info

Container component for grouping information elements.

```tsx
<BreathingExercise.Info style={containerStyle}>
  {/* Information components */}
</BreathingExercise.Info>
```

## Styling

### Theme Integration

```tsx
import { useAppTheme } from "@ovok/native";

const ThemedBreathingExercise = () => {
  const theme = useAppTheme();

  return (
    <BreathingExercise
      style={{
        backgroundColor: theme.colors.surface,
      }}
      // ... other props
    >
      <BreathingExercise.MethodName
        style={{
          color: theme.colors.primary,
        }}
      />
      <BreathingExercise.RemainingTime
        style={{
          color: theme.colors.onSurface,
        }}
      />
    </BreathingExercise>
  );
};
```

### Custom Styling

```tsx
const customStyles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f8f9fa",
  },
  progressBar: {
    height: 6,
    backgroundColor: "#e9ecef",
    borderRadius: 3,
  },
  animation: {
    width: 280,
    height: 280,
  },
  info: {
    alignItems: "center",
    gap: 16,
    padding: 24,
    backgroundColor: "white",
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
});
```

## Accessibility

The component does not add the semantics below automatically. Apply the props to
the root and child components in the integrating app, and verify announcements
with the screen readers and input methods your app supports.

### Screen Reader Support

```tsx
<BreathingExercise
  accessible={true}
  accessibilityRole="timer"
  accessibilityLabel="Guided breathing exercise"
  accessibilityHint="Follow the breathing pattern with animation and voice guidance"
>
  <BreathingExercise.MethodName
    accessibilityLiveRegion="polite"
    accessibilityRole="text"
  />
  <BreathingExercise.RemainingTime
    accessibilityLiveRegion="polite"
    accessibilityRole="timer"
  />
</BreathingExercise>
```

### Keyboard Navigation

React Native `View` does not provide keyboard navigation by itself. The example
below shows host-side focus callbacks only; implement focus order and actions in
the app if a keyboard or switch-access experience is required.

```tsx
<BreathingExercise
  onFocus={() => console.log("Exercise focused")}
  onBlur={() => console.log("Exercise unfocused")}
>
  {/* Components */}
</BreathingExercise>
```

## Performance

### Optimization Tips

```tsx
// ✅ Good: Memoize breathing patterns
const breathingPattern = React.useMemo(
  () => [
    { type: "inhale", duration: 4 },
    { type: "hold", duration: 4 },
    { type: "exhale", duration: 4 },
  ],
  [],
);

// ✅ Good: Memoize completion callback
const handleFinish = React.useCallback(() => {
  // Handle completion
}, []);

// ✅ Good: Use stable style objects
const containerStyle = React.useMemo(
  () => ({
    flex: 1,
    backgroundColor: "#f5f5f5",
  }),
  [],
);
```

### Performance Monitoring

```tsx
import { startTransition } from "react";

const PerformantBreathingExercise = () => {
  const [stats, setStats] = React.useState(null);

  const handleFinish = React.useCallback(() => {
    startTransition(() => {
      setStats({ completedAt: Date.now() });
    });
  }, []);

  return <BreathingExercise onFinish={handleFinish} />;
};
```

## Testing

### Component Testing

```tsx
import { render, screen } from "@testing-library/react-native";
import { BreathingExercise } from "@ovok/native/breathing-exercise";

describe("BreathingExercise", () => {
  const defaultProps = {
    methods: [
      { type: "inhale", duration: 4 },
      { type: "hold", duration: 4 },
      { type: "exhale", duration: 4 },
    ],
    repeat: 1,
  };

  it("renders correctly", () => {
    render(
      <BreathingExercise {...defaultProps}>
        <BreathingExercise.MethodName />
      </BreathingExercise>,
    );

    expect(screen.getByRole("timer")).toBeOnTheScreen();
  });

  it("displays initial method", () => {
    render(
      <BreathingExercise {...defaultProps}>
        <BreathingExercise.MethodName />
      </BreathingExercise>,
    );

    expect(screen.getByText(/inhale/i)).toBeOnTheScreen();
  });

  it("calls onFinish when complete", () => {
    const onFinish = jest.fn();

    render(
      <BreathingExercise {...defaultProps} onFinish={onFinish}>
        <BreathingExercise.MethodName />
      </BreathingExercise>,
    );

    // Test completion logic
  });
});
```

### Integration Testing

```tsx
describe("BreathingExercise Integration", () => {
  it("integrates with provider correctly", () => {
    const TestComponent = () => {
      const { progress, methodType } = useBreathingExercise();
      return (
        <View>
          <Text testID="progress">{progress.value}</Text>
          <Text testID="method">{methodType}</Text>
        </View>
      );
    };

    render(
      <BreathingExercise {...defaultProps}>
        <TestComponent />
      </BreathingExercise>,
    );

    expect(screen.getByTestId("progress")).toBeOnTheScreen();
    expect(screen.getByTestId("method")).toBeOnTheScreen();
  });
});
```

## Common Patterns

### Session Management

```tsx
const useBreathingSession = (pattern, cycles) => {
  const [isActive, setIsActive] = React.useState(false);
  const [currentSession, setCurrentSession] = React.useState(null);

  const startSession = React.useCallback(() => {
    setCurrentSession({
      startTime: Date.now(),
      pattern,
      cycles,
    });
    setIsActive(true);
  }, [pattern, cycles]);

  const endSession = React.useCallback(() => {
    setIsActive(false);
    if (currentSession) {
      const duration = Date.now() - currentSession.startTime;
      // Save session data
    }
    setCurrentSession(null);
  }, [currentSession]);

  return { isActive, startSession, endSession };
};
```

### Error Boundaries

```tsx
class BreathingExerciseErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("BreathingExercise error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <FallbackBreathingUI />;
    }

    return this.props.children;
  }
}
```

## Best Practices

### 1. Configuration Management

```tsx
// ✅ Good: Define patterns as constants
const BREATHING_PATTERNS = {
  BEGINNER: [
    { type: "inhale", duration: 3 },
    { type: "hold", duration: 2 },
    { type: "exhale", duration: 4 },
  ],
  INTERMEDIATE: [
    { type: "inhale", duration: 4 },
    { type: "hold", duration: 4 },
    { type: "exhale", duration: 6 },
  ],
  ADVANCED: [
    { type: "inhale", duration: 4 },
    { type: "hold", duration: 7 },
    { type: "exhale", duration: 8 },
  ],
} as const;
```

### 2. Error Handling

```tsx
const SafeBreathingExercise = (props) => {
  const [error, setError] = React.useState(null);

  const handleError = React.useCallback((error) => {
    setError(error);
    console.error("Breathing exercise error:", error);
  }, []);

  if (error) {
    return <ErrorFallback error={error} retry={() => setError(null)} />;
  }

  return (
    <BreathingExerciseErrorBoundary onError={handleError}>
      <BreathingExercise {...props} />
    </BreathingExerciseErrorBoundary>
  );
};
```

### 3. Lifecycle Management

```tsx
const ManagedBreathingExercise = (props) => {
  const [isActive, setIsActive] = React.useState(false);

  React.useEffect(() => {
    // Cleanup on unmount
    return () => {
      setIsActive(false);
    };
  }, []);

  const handleFinish = React.useCallback(() => {
    setIsActive(false);
    props.onFinish?.();
  }, [props.onFinish]);

  return <BreathingExercise {...props} onFinish={handleFinish} />;
};
```

---

The `BreathingExercise` component provides a comprehensive foundation for building guided breathing experiences with maximum flexibility and minimal complexity. Its compound component architecture ensures both ease of use and extensive customization capabilities.
