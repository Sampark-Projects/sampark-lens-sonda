---
outline: deep
---

# Sampark Lens for Rolldown

See what ends up in your Rolldown bundles, file by file.

## 1. Install the package

<!--@include: ../parts/install.md-->

## 2. Add the plugin

Turn on source maps and add the plugin in `rolldown.config.js`:

```js{2,6,9}
import { defineConfig } from 'rolldown';
import SamparkLens from 'sampark-lens/rolldown';

export default defineConfig( {
  output: {
    sourcemap: true
  },
  plugins: [
    SamparkLens()
  ]
} );
```

::: warning Put the plugin first
Keep Sampark Lens at the start of the `plugins` array. It then sees the original imports before other plugins change them.
:::

<!--@include: ../parts/after-build.md-->
