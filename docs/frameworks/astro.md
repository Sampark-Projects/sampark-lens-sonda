---
outline: deep
---

# Sampark Lens for Astro

See what ends up in your Astro client and server bundles.

## 1. Install the package

<!--@include: ../parts/install.md-->

## 2. Add the integration

Turn on source maps and add Sampark Lens in `astro.config.mjs`:

```js{2,7,11}
import { defineConfig } from 'astro/config';
import SamparkLens from 'sampark-lens/astro';

export default defineConfig({
  vite: {
    build: {
    sourcemap: true
    }
  },
  integrations: [
    SamparkLens()
  ]
});
```

::: tip No client report?
Astro sends no JavaScript to the browser unless a page needs it. A site without client scripts produces no client report.
Turn on the server report below to analyze the server code.
:::

### Report on the server bundle

By default only the client bundle is analyzed. Set `server` to `true` to get a second report for the server bundle.
The example uses the Node adapter.

```js{16-18}
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import SamparkLens from 'sampark-lens/astro';

export default defineConfig({
  output: 'server',
  adapter: node( {
    mode: 'standalone'
  } ),
  vite: {
    build: {
    sourcemap: true
    }
  },
  integrations: [
    SamparkLens( {
    server: true
    } )
  ]
});
```

<!--@include: ../parts/after-build.md-->
