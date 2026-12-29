<img src="docs/public/logo.svg" width="72" alt="" />

# Sampark Lens

**See what's inside your bundle.**

Sampark Lens reads the source maps of your finished build and shows how much space each file takes, and why it is there. It
creates an interactive HTML report for people and a JSON report for scripts.

This repository contains two things:

- **The build plugin**, which developers add to their projects
- **The website**, with the documentation and a demo report. This is what you deploy on a server

## Deploy the website with Docker Compose

You need a Linux server with Git, Docker 24 or newer and Docker Compose v2.

```bash
git clone --branch release/qa https://github.com/Sampark-Projects/sampark-lens-sonda.git
cd sampark-lens-sonda
cp deploy/.env.example deploy/.env
nano deploy/.env                    # set SITE_URL and SUPPORT_EMAIL
docker compose -f deploy/docker-compose.yml up -d --build
sh deploy/check.sh                  # must end with "All checks passed."
```

The website then runs on port 8080 of the server itself. HTTPS, updates and settings are explained in
[deploy/README.md](deploy/README.md).

## Use the plugin

The plugin is not on the public npm registry yet. Build the package file, then install it in your project:

```bash
docker compose -f deploy/docker-compose.yml run --rm --build packages
npm install -D /path/to/deploy/packages/sampark-lens-0.14.0.tgz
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

## Development

The repository is a pnpm workspace.

| Package                                | Purpose                                           |
| -------------------------------------- | ------------------------------------------------- |
| `packages/sampark-lens`                | Analyzer, integrations and command line           |
| `packages/html-report`                 | The HTML report, built as a single file           |
| `packages/load-source-map`             | Reads source maps                                 |
| `packages/sampark-unplugin-sourcemaps` | Plugin that loads source maps of imported modules |
| `playground`                           | One sample project for each supported tool        |

```bash
pnpm install
pnpm build
pnpm test
pnpm docs:dev
```

Product name, links, footer text and brand colors are in `brand.config.json`. License texts are not configurable.
