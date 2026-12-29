---
outline: deep
---

# Size map

The size map is a treemap: it turns your build into a map of rectangles. The larger the rectangle, the more space the file takes.

<CustomImage
  src="/treemap.png"
  alt="Size map of a JavaScript bundle with nested rectangles for folders and files"
  caption="Size map of one JavaScript file from the demo report"
/>

## Move around

- Click a **folder** to zoom in to it.
- Click an **asset** to see the source files inside it.
- Click a **source file** to open its details.
- Use the filter box to keep only matching names. Start with `-` to hide them instead.

## Read the colors

Files are blue tiles, and the blue gets stronger as a file's share of the total grows. Folders are white frames around
their files. Sizes follow the compression setting above the map.

<CustomImage
  src="/sizes-switcher.png"
  alt="Compression menu with the options Uncompressed, GZIP and Brotli"
  caption="GZIP and Brotli appear when those options are turned on"
/>

## The `[unassigned]` tile

This tile stands for output that no source map entry covers. Typical causes are:

- comments
- helper code that the bundler adds
- code from plugins that do not create source maps

If the tile is large, a tool such as the
[Source Map Visualization](https://evanw.github.io/source-map-visualization/) can show which part of the output it is.
