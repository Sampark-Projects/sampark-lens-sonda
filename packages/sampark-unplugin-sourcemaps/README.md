# sampark-unplugin-sourcemaps

Loads the source maps that your dependencies already ship, so that your bundler can use them. Works with Vite, Rollup,
Rolldown, esbuild, webpack, Rspack and Farm.

## Install

```bash
npm install -D sampark-unplugin-sourcemaps
```

## Use

Add the plugin for your bundler and turn on source maps.

### Vite

```js
// vite.config.js
import { defineConfig } from 'vite';
import { ViteSourcemap } from 'sampark-unplugin-sourcemaps';

export default defineConfig({
	plugins: [ViteSourcemap()],
	build: {
		sourcemap: true
	}
});
```

### Rollup

```js
// rollup.config.js
import { defineConfig } from 'rollup';
import { RollupSourcemap } from 'sampark-unplugin-sourcemaps';

export default defineConfig({
	output: {
		sourcemap: true
	},
	plugins: [RollupSourcemap()]
});
```

### esbuild

```js
import { build } from 'esbuild';
import { EsbuildSourcemap } from 'sampark-unplugin-sourcemaps';

build({
	sourcemap: true,
	plugins: [EsbuildSourcemap()]
});
```

### webpack

```js
// webpack.config.js
const { WebpackSourcemap } = require('sampark-unplugin-sourcemaps');

module.exports = {
	devtool: 'source-map',
	plugins: [WebpackSourcemap()]
};
```

`RolldownSourcemap`, `RspackSourcemap` and `FarmSourcemap` work the same way.

## Options

| Option    | Default     | Purpose                                   |
| --------- | ----------- | ----------------------------------------- |
| `include` | `/\.js$/`   | Load source maps for modules that match   |
| `exclude` | `undefined` | Skip modules that match, even if included |

## License

Released under the MIT License. See `LICENSE.md` and `THIRD_PARTY_NOTICES.md`.

A product by Sampark Softwares Pvt Ltd.
