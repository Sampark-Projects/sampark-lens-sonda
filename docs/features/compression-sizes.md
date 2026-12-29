---
outline: deep
---

# Compression sizes

Servers usually compress files before they send them. Turn on [`gzip`](/configuration#gzip) and
[`brotli`](/configuration#brotli) to see compressed sizes next to the original ones.

## Sizes of whole assets

<CustomImage
  src="/sizes-asset.png"
  alt="Asset details with original, GZIP and Brotli sizes and estimated download times"
  caption="Asset details with sizes and estimated download times on slow 3G"
/>

Each asset is compressed as a whole, so these numbers are close to what a server sends. Small differences come from the
compression level your server uses.

## Sizes of single files

<CustomImage
  src="/sizes-source.png"
  alt="Bundled, GZIP and Brotli size of one source file"
  caption="Compressed sizes of a single source file are estimates"
/>

A file inside a bundle has no compressed size of its own, because compression works across the whole bundle. Sampark Lens
estimates it in three steps:

1. Compress every source file separately.
2. Add up the results.
3. Scale each result down so that the total matches the real compressed size of the asset.

::: info Example
An asset contains two files. Each compresses to 500 bytes alone, 1000 bytes in total. The whole asset compresses to 800
bytes. Each file is then shown as 400 bytes.
:::

The estimates always add up to the real total. The share of a single file can be slightly off, because it depends on what
the file has in common with the rest of the bundle.
