---
outline: deep
---

# Sampark Lens for esbuild

See what ends up in your esbuild bundles, file by file.

## 1. Install the package

<!--@include: ../parts/install.md-->

## 2. Add the plugin

Turn on source maps and add the plugin in your build script:

```js{2,5,7}
import { build } from 'esbuild';
import SamparkLens from 'sampark-lens/esbuild';

build( {
  sourcemap: true,
  plugins: [
    SamparkLens()
  ]
} );
```

<!--@include: ../parts/after-build.md-->
