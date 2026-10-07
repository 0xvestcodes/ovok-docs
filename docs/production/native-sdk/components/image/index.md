---
title: Image
description: Image rendering exports from the @ovok/native/image module
---

# Image

The `image` subpath currently exports [`OptimizedImage`](/native-sdk/components/optimized-image), its
props type, and image-dimension helpers. The component uses the configured Ovok
client and `expo-image` to size, optimize, and load an image URI.

```tsx
import { OptimizedImage } from "@ovok/native/image";

<OptimizedImage uri={imageUri} width={320} aspectRatio={16 / 9} fit="cover" />
```

Render it below `OvokProvider`. Use the component reference for URL behavior, retry
limits, fallbacks, and sizing props.
