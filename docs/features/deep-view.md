---
outline: deep
---

# Deep view

Most npm packages ship files that are already bundled. By default, the report shows those files as they are:

<CustomImage
  src="/treemap.png"
  alt="Size map that shows the files of a bundle"
  caption="The size map of a bundle"
/>

This is enough to see which packages you use and how large they are. Sometimes you need to know which part of a package
takes the space. Turn on [`deep`](/configuration#deep), and Sampark Lens reads the source maps of your dependencies and
shows their original source files instead of the bundled ones.

## Limits

- It works only for packages that publish valid source maps.
- It makes the build slower, most of all in projects with many dependencies.
- It makes [compressed sizes of single files](/features/compression-sizes#sizes-of-single-files) less exact.
