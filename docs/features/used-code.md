---
outline: deep
---

# Inspect code

Bundlers remove code that nothing uses. Turn on [`sources`](/configuration#sources) to see what was kept.

::: danger The report will contain your source code
Take care when you share a report that was created with `sources`. It includes the **source code** of your assets.
:::

Open the details of an input and expand **Usage**. The highlighted parts are in the final bundle. Everything else was
removed.

<CustomImage
  src="/used-code.png"
  alt="Source code with the parts that are in the bundle highlighted"
  caption="Highlighted code is part of the bundle"
/>
