---
title: Tab Container
description: Main tab container component that manages state and provides context for tab items
sidebar_position: 1
---

# Tab Container

The main Tab container component that manages the selected state and provides context to child `Tab.Item` components through the compound component pattern.

## Quick Example

```tsx
import { Tab } from "@ovok/native";
import React from "react";
import { StyleSheet, View } from "react-native";

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
});

const TabContainerExample = () => {
  const [activeTab, setActiveTab] = React.useState("first");

  return (
    <View style={styles.container}>
      <Tab value={activeTab} onChange={setActiveTab}>
        <Tab.Item value="first">First Tab</Tab.Item>
        <Tab.Item value="second">Second Tab</Tab.Item>
        <Tab.Item value="third">Third Tab</Tab.Item>
      </Tab>
    </View>
  );
};

export default TabContainerExample;
```

## Props

| Prop       | Type                      | Required | Default | Description                               |
| ---------- | ------------------------- | -------- | ------- | ----------------------------------------- |
| `value`    | `string`                  | ✓        | -       | Currently selected tab value              |
| `onChange` | `(value: string) => void` | ✓        | -       | Callback fired when tab selection changes |
| `style`    | `StyleProp<ViewStyle>`    | -        | -       | Custom container styles                   |
| `testID`   | `string`                  | -        | -       | Test identifier for automated testing     |
| `children` | `React.ReactNode`         | -        | -       | Tab.Item components to render             |

## Component Behavior

The Tab container component:

1. **State Management**: Manages the currently selected tab through controlled props
2. **Context Provision**: Provides tab state to all child components via React Context
3. **Layout Container**: Renders a horizontal flexbox container for tab items
4. **Event Handling**: Handles tab selection changes and notifies parent components

The container adds no accessibility role or label. Add accessibility semantics to the tab items or surrounding navigation according to the host app.

## Related Components

- [Tab.Item](/native-sdk/components/tab/tab-item) - Individual tab item components
