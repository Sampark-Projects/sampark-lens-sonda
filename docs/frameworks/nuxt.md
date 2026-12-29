---
outline: deep
---

# Sampark Lens for Nuxt

See what ends up in your Nuxt client and server bundles.

## 1. Install the package

<!--@include: ../parts/install.md-->

## 2. Add the integration

Turn on source maps and add Sampark Lens in `nuxt.config.ts`:

```js{1,5,8}
import SamparkLens from 'sampark-lens/nuxt';

export default defineNuxtConfig( {
  sourcemap: {
    client: true
  },
  modules: [
    SamparkLens()
  ]
} );
```

### Report on the server bundle

By default only the client bundle is analyzed. Set `server` to `true` to get a second report for the server bundle.
Nuxt also needs `sourcemap.server`.

```js{6,9-11}
import SamparkLens from 'sampark-lens/nuxt';

export default defineNuxtConfig( {
  sourcemap: {
    client: true,
    server: true
  },
  modules: [
    SamparkLens( {
      server: true
    } )
  ]
} );
```

<!--@include: ../parts/after-build.md-->
