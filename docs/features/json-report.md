---
outline: deep
---

# JSON report

Use the JSON report to feed bundle data into your own tools, for example a size check in CI. It holds the same data as the
HTML report.

Set [`format`](/configuration#format) to `'json'` and build your project. The file is written to
[`outputDir`](/configuration#outputdir), which is `.sampark-lens` by default.

## Structure

```json
{
	"metadata": {
		"version": "0.14.0",
		"generatedAt": "2026-06-07T12:00:00.000Z",
		"integration": "rolldown",
		"sources": true,
		"gzip": true,
		"brotli": true
	},
	"resources": [
		{
			"kind": "chunk",
			"name": "src/utils.ts",
			"type": "script",
			"format": "esm",
			"uncompressed": 1598,
			"gzip": 473,
			"brotli": 436,
			"parent": "dist/index.js"
		}
	],
	"connections": [
		{
			"kind": "import",
			"source": "src/index.ts",
			"target": "src/utils.ts",
			"original": "./utils.js"
		}
	],
	"dependencies": [
		{
			"name": "@jridgewell/remapping",
			"paths": ["node_modules/@jridgewell/remapping"]
		}
	],
	"issues": [],
	"sourcemaps": []
}
```

The TypeScript types are in
[`types.ts`](https://github.com/TODO_GITHUB_ORG/sampark-lens/blob/main/packages/sampark-lens/src/report/types.ts).

### Metadata

`metadata` describes how the report was created:

- **version**: the Sampark Lens version
- **generatedAt**: the time of creation, in ISO 8601 format
- **integration**: the bundler or framework
- **sources**: whether [`sources`](/configuration#sources) was on. If so, `sourcemaps` is filled in.
- **gzip**: whether [`gzip`](/configuration#gzip) was on. If so, `asset` and `chunk` resources have a `gzip` size.
- **brotli**: whether [`brotli`](/configuration#brotli) was on. If so, `asset` and `chunk` resources have a `brotli` size.

### Resources

The `resources` field lists every file that Sampark Lens found.

All resources share these field names. Which ones are present depends on the kind.

- **kind**: The kind of the resource:
  - `filesystem`
  - `sourcemap`
  - `asset`
  - `chunk`
- **name**: The path to the resource, relative to the project root.
- **type**: The type of the resource:
  - `component`
  - `font`
  - `image`
  - `script`
  - `style`
  - `other`: For resources that don't fit into any of the above categories.
- **format**: The format of the JavaScript module:
  - `esm`
  - `cjs`
  - `amd`
  - `umd`
  - `iife`
  - `system`
  - `other`: For non-JavaScript modules or when the format is unknown.
- **uncompressed**: The uncompressed size of the resource in bytes.
- **gzip**: The gzip-compressed size of the resource in bytes.
- **brotli**: The Brotli-compressed size of the resource in bytes.
- **parent**: The name of the parent resource, if applicable.

#### `filesystem` resource

Represents a file loaded from the filesystem by the bundler during the build process. Fields:

- `kind`
- `name`
- `type`
- `format`
- `uncompressed`

The `gzip`, `brotli`, and `parent` fields are not present.

#### `sourcemap` resource

Represents a file found in the sourcemap of a `filesystem` resource. Fields:

- `kind`
- `name`
- `type`
- `format`
- `uncompressed`
- `parent`: The name of the associated `filesystem` resource; can be `null`.

The `gzip` and `brotli` fields are not present.

#### `asset` resource

Represents an output file from the build process, such as JavaScript or CSS. Fields:

- `kind`
- `name`
- `type`
- `uncompressed`
- `gzip`
- `brotli`

The `format` and `parent` fields are not present.

#### `chunk` resource

Represents a chunk of code from an `asset` contributed by `filesystem` or `sourcemap` resources. Fields:

- `kind`
- `name`
- `type`
- `format`
- `uncompressed`
- `gzip`
- `brotli`
- `parent`: The name of the `asset` resource to which this chunk belongs; can be `null`.

### Connections

The `connections` field lists the links between resources. Each link points from the file that loads another file (`source`) to the file that is loaded (`target`). Fields:

- **kind**: The kind of the connection:
  - `entrypoint`
  - `import`
  - `require`
  - `dynamic-import`
  - `sourcemap`
- **source**: The name of the source resource, relative to the project root.
- **target**: The name of the target resource, relative to the project root.
- **original**: The original path used in the source code to import or require the target.

#### `entrypoint` connection

Represents the connection between the `asset` resource and the `filesystem` resource that is its entry point.

- `kind`: `entrypoint`
- `source`: The `asset` resource name.
- `target`: The `filesystem` resource name that is the asset's entry point.
- `original`: `null`.

#### `import`, `require`, and `dynamic-import` connections

Represent connections between two `filesystem` resources.

- `kind`: One of `import`, `require`, or `dynamic-import`
- `source`: The importing `filesystem` resource.
- `target`: The imported `filesystem` resource.
- `original`: The import path used in source code.

#### `sourcemap` connection

Represents the connection between a `filesystem` resource and a `sourcemap` resource.

- `kind`: `sourcemap`
- `source`: The `filesystem` resource containing the sourcemap.
- `target`: The `sourcemap` resource.
- `original`: `null`.

### Dependencies

The `dependencies` field lists the external packages. Fields:

- **name**: The name of the dependency (usually the package name).
- **paths**: An array of paths to the dependency in the project. More than one path means that the package is installed several times.

### Issues

The `issues` field is an array of problems found in the build, such as duplicated dependencies and circular imports. Fields:

- **type**: The kind of the issue.
- **severity**: `info`, `warning` or `error`.
- **message**: A description of the issue.
- **data**: Extra details. The shape depends on the type. Can be missing.

### Sourcemaps

The `sourcemaps` field holds the source maps of `asset` resources. Fields:

- **name**: The name of the sourcemap resource, relative to the project root.
- **map**: A stringified sourcemap object, including only the `mappings`, `sources`, and `sourcesContent` fields.

The array is empty unless [`sources`](/configuration#sources) is turned on.
