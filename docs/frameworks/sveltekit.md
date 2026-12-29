---
outline: deep
---

# Sampark Lens for SvelteKit

See what ends up in your SvelteKit client and server bundles.

## 1. Install the package

<!--@include: ../parts/install.md-->

## 2. Add the integration

Turn on source maps and add Sampark Lens in `vite.config.ts`:

```js{3,7,11}
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import SamparkLens from 'sampark-lens/sveltekit';

export default defineConfig({
  build: {
    sourcemap: true
  },
  plugins: [
    sveltekit(),
    SamparkLens()
  ]
});
```

### Report on the server bundle

By default only the client bundle is analyzed. Set `server` to `true` to get a second report for the server bundle.
The `build.sourcemap` option covers both builds.

```js{11-13}
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import SamparkLens from 'sampark-lens/sveltekit';

export default defineConfig({
  build: {
    sourcemap: true
  },
  plugins: [
    sveltekit(),
    SamparkLens( {
      server: true
    } )
  ]
} );
```

<!--@include: ../parts/after-build.md-->
