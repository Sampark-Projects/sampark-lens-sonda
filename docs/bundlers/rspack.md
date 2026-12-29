---
outline: deep
---

# Sampark Lens for Rspack

See what ends up in your Rspack bundles, file by file.

## 1. Install the package

<!--@include: ../parts/install.md-->

## 2. Add the plugin

Turn on source maps and add the plugin in `rspack.config.js`:

```js{1,4,6}
import SamparkLens from 'sampark-lens/rspack';

export default {
  devtool: 'source-map',
  plugins: [
    new SamparkLens()
  ]
};
```

<!--@include: ../parts/after-build.md-->
