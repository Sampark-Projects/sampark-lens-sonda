---
outline: deep
---

# Configuration

Every integration takes the same optional settings object:

```js
SamparkLens({
	open: false,
	gzip: true
});
```

The defaults are:

```js
{
  enabled: true,
  include: null,
  exclude: null,
  format: 'html',
  filename: 'sampark-lens_[index]',
  outputDir: '.sampark-lens',
  open: true,
  deep: false,
  sources: false,
  gzip: false,
  brotli: false
}
```

Options such as `deep`, `sources`, `gzip` and `brotli` add work to the build or data to the report. Turn them on when you
need them.

## Report file

### `enabled`

- **Type:** `boolean`
- **Default:** `true`

Turns the plugin on or off.

### `format`

- **Type:** `'html'` | `'json'` | `Array<'html' | 'json'>`
- **Default:** `'html'`

The report format. Pass an array, for example `['html', 'json']`, to write one file per format.

### `filename`

- **Type:** `string`
- **Default:** `'sampark-lens_[index]'` for bundlers and `'sampark-lens_[env]_[index]'` for frameworks

The name of the report file, without its extension. An absolute path overrides `outputDir`. Two placeholders are available:

- `[index]` is a number that goes up with each report, so earlier reports are kept.
- `[env]` is the environment, such as `client` or `server`. Framework integrations use it.

Use a fixed name such as `'sampark-lens'` to overwrite the same file every time.

### `outputDir`

- **Type:** `string`
- **Default:** `'.sampark-lens'`

The folder for reports, relative to the current working directory or absolute. It is created if it does not exist.

You will usually want to add this folder to `.gitignore`.

### `open`

- **Type:** `boolean` | `'html'` | `'json'`
- **Default:** `true`

Opens the report in the default program after the build. If you create several formats, name the one to open.

## Report contents

### `include`

- **Type:** `Array<RegExp>` | `null`
- **Default:** `null`

Output files to include. All files are included by default. Patterns are matched against the relative paths shown in the
report, so `[ /\.js$/ ]` keeps only JavaScript files.

### `exclude`

- **Type:** `Array<RegExp>` | `null`
- **Default:** `null`

Output files to leave out. This wins over `include`. Files that end in `.map` or `.d.ts` are always left out. For example,
`[ /\.css$/ ]` leaves out all CSS files.

### `deep`

- **Type:** `boolean`
- **Default:** `false`

Reads the source maps that dependencies publish and splits each dependency into its original source files. The build takes
longer, and GZIP and Brotli estimates become less exact. See [Deep view](/features/deep-view).

### `sources`

- **Type:** `boolean`
- **Default:** `false`

Adds source maps to the report so that you can [inspect the code](/features/used-code) that was kept.

::: danger The report will contain your source code
With `sources` turned on, the report is much larger and includes the **source code** of your assets. Take care when you
share a report of a private project.
:::

### `gzip`

- **Type:** `boolean`
- **Default:** `false`

Calculates sizes after GZIP compression. Sizes of single files are estimates. See
[Compression sizes](/features/compression-sizes). The build takes longer.

### `brotli`

- **Type:** `boolean`
- **Default:** `false`

Calculates sizes after Brotli compression. Sizes of single files are estimates. See
[Compression sizes](/features/compression-sizes). The build takes longer.

### `server`

- **Type:** `boolean`
- **Default:** `false`

Also creates a report for the server bundle. Only framework integrations support this option.
