<img src="https://TODO_WEBSITE/logo.svg" width="72" alt="" />

# Sampark Lens

**See what's inside your bundle.**

Sampark Lens reads the source maps of your finished build and shows how much space each file takes, and why it is there. It
creates an interactive HTML report for people and a JSON report for scripts.

## Quick start

Install the package:

```bash
npm install -D sampark-lens
```

Turn on source maps and add the plugin. For Vite:

```js
import { defineConfig } from 'vite';
import SamparkLens from 'sampark-lens/vite';

export default defineConfig({
	build: { sourcemap: true },
	plugins: [SamparkLens()]
});
```

Build your project. The report is written to the `.sampark-lens` folder and opens in your browser.

## Supported tools

- **Bundlers:** Vite, Rollup, Rolldown, esbuild, webpack, Rspack
- **Frameworks:** Next.js, Nuxt, Astro, SvelteKit, Angular CLI

Setup guides and all options are at https://TODO_WEBSITE.

## Help

- Questions: TODO_EMAIL
- Bugs: https://github.com/TODO_GITHUB_ORG/sampark-lens/issues

## License

Released under the MIT License. Sampark Lens is based on an open-source project. `LICENSE.md` contains the license and
`THIRD_PARTY_NOTICES.md` lists the original project and other included software.

A product by Sampark Softwares Pvt Ltd.
