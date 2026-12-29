---
outline: deep
---

# Dependency tree

The dependency tree answers the question "Why is this file in my bundle?" Open the details of any input and expand
**Usage** to see it.

<CustomImage
  src="/dependency-tree.png"
  alt="Numbered list of imports from the entry point down to the selected file"
  caption="Each step leads from the entry point towards the selected file"
/>

Read it from top to bottom. The first step is the entry point of the asset. Each following step is a file that the previous
one pulls in, down to the file you are looking at.

## Kinds of steps

**Entry point.** The file where the bundle starts.

**Import, require or dynamic import.** A file that the previous one loads. The step shows the path as it is written in the
code and the file it was resolved to.

::: warning The kind is not always exact
Some bundlers do not record how a file was loaded. All steps are then shown as imports.
:::

**Source map.** A file that was found in the source map of the previous one. These steps appear only with
[deep view](/features/deep-view).
