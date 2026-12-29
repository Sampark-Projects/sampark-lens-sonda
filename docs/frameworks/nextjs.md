---
outline: deep
---

# Sampark Lens for Next.js

See what ends up in your Next.js client and server bundles.

## 1. Install the package

<!--@include: ../parts/install.md-->

## 2. Add the integration

Turn on source maps and add Sampark Lens in `next.config.ts`:

```js{1,4,7,10}
import SamparkLens from 'sampark-lens/next';
import type { NextConfig } from 'next';

const withSamparkLensAnalyzer = SamparkLens();

const config: NextConfig = {
  productionBrowserSourceMaps: true
};

export default withSamparkLensAnalyzer( config );
```

::: warning Turbopack is not supported
Sampark Lens works through the webpack plugin API, which Turbopack does not offer. Recent Next.js versions build with
Turbopack by default, so set your build script to `next build --webpack`.
:::

### Report on the server bundle

By default only the client bundle is analyzed. Set `server` to `true` to get a second report for the server bundle.
Next.js also needs `experimental.serverSourceMaps`.

```js{4-6,11}
import SamparkLens from 'sampark-lens/next';
import type { NextConfig } from 'next';

const withSamparkLensAnalyzer = SamparkLens( {
  server: true
} );

const config: NextConfig = {
  productionBrowserSourceMaps: true,
  experimental: {
    serverSourceMaps: true
  }
};

export default withSamparkLensAnalyzer( config );
```

<!--@include: ../parts/after-build.md-->
