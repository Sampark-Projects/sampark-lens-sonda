---
outline: deep
---

# Sampark Lens for webpack

See what ends up in your webpack bundles, file by file.

## 1. Install the package

<!--@include: ../parts/install.md-->

## 2. Add the plugin

Turn on source maps and add the plugin in `webpack.config.js`:

```js{1,4,6}
import SamparkLens from 'sampark-lens/webpack';

export default {
  devtool: 'source-map',
  plugins: [
    new SamparkLens()
  ]
};
```

<!--@include: ../parts/after-build.md-->
