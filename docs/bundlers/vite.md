---
outline: deep
---

# Sampark Lens for Vite

See what ends up in your Vite bundles, file by file.

## 1. Install the package

<!--@include: ../parts/install.md-->

## 2. Add the plugin

Turn on source maps and add the plugin in `vite.config.js`:

```js{2,6,9}
import { defineConfig } from 'vite';
import SamparkLens from 'sampark-lens/vite';

export default defineConfig( {
  build: {
    sourcemap: true
  },
  plugins: [
    SamparkLens()
  ]
} );
```

::: warning CSS is not included
Vite does not create source maps for CSS in production builds, so CSS files do not appear in the report. The
[Vite issue](https://github.com/vitejs/vite/issues/2830) tracks this.
:::

<!--@include: ../parts/after-build.md-->
