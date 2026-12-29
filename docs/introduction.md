---
outline: deep
---

# What is Sampark Lens?

Sampark Lens shows you what is inside your JavaScript and CSS bundles. It adds up the size of every file in the final
build, tells you why each file is there, and presents the result as an interactive report or as JSON.

Open the <a href="/demo.html" target="_blank">demo report</a> to try it with sample data.

## What you can do with it

- **Find large files.** The size map draws every file in proportion to its size.
- **Find out why a file is included.** The dependency tree lists each import from the entry point down to the file.
- **Compare compressed sizes.** Turn on GZIP and Brotli to see sizes and estimated download times.
- **See which code survived.** Tree-shaken code is easy to spot, because the report highlights the parts that were kept.
- **Spot duplicated dependencies.** The report warns you when a package is installed more than once.
- **Automate checks.** The JSON report contains the same data as the HTML report.

## How it measures

Bundlers change your code late in the build. They remove unused parts, shorten names and strip whitespace. Tools that
measure earlier tend to report sizes that are too large.

Sampark Lens waits until the bundler has written its files, then reads their source maps. A source map records which
original file each piece of output came from, so the sizes describe the code that you ship. Bundler hooks are used only for
extra details, such as module formats and import lists.

This also keeps Sampark Lens independent of any one bundler. If a tool writes valid source maps, its output can be measured
the same way.

## Supported tools

| Bundlers                       | Frameworks                             |
| ------------------------------ | -------------------------------------- |
| [Vite](/bundlers/vite)         | [Next.js](/frameworks/nextjs)          |
| [Rollup](/bundlers/rollup)     | [Nuxt](/frameworks/nuxt)               |
| [Rolldown](/bundlers/rolldown) | [Astro](/frameworks/astro)             |
| [esbuild](/bundlers/esbuild)   | [SvelteKit](/frameworks/sveltekit)     |
| [webpack](/bundlers/webpack)   | [Angular CLI](/frameworks/angular-cli) |
| [Rspack](/bundlers/rspack)     |                                        |
