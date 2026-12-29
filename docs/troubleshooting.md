---
outline: deep
---

# Troubleshooting

## No report appears

1. Check that source maps are turned on in your bundler or framework.
2. Check that the plugin is registered and that `enabled` is not `false`.
3. For Next.js, check that you build with `next build --webpack`.

## The report shows assets but no files inside them

The build ran without source maps, or a plugin removed them. The report's home page shows a warning in this case.

## CSS is missing

Vite does not create CSS source maps for production builds. See the note on the [Vite page](/bundlers/vite).

## File connections are missing or wrong

With Rollup and Rolldown, put Sampark Lens first in the `plugins` array.

## The report file is very large

[`sources`](/configuration#sources) stores your source code in the report, and [`deep`](/configuration#deep) adds every
source file of your dependencies. Turn off the ones you do not need.

## The build became slow

[`deep`](/configuration#deep), [`gzip`](/configuration#gzip) and [`brotli`](/configuration#brotli) all add work. Turn them
on only while you investigate.

## The `[unassigned]` tile is large

That code has no entry in the source map. See [the `[unassigned]` tile](/features/treemap-graph#the-unassigned-tile).

## Some dependencies are not split up in deep view

Their packages do not publish source maps, or publish broken ones. Those dependencies stay grouped by the files they ship.
