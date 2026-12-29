---
outline: deep
---

# Sampark Lens for Angular CLI

Angular CLI has no plugin hook for this kind of analysis, so Sampark Lens runs as a command after the build.

## 1. Install the package

<!--@include: ../parts/install.md-->

## 2. Turn on stats and source maps

Add these options in `angular.json` for each project you want to analyze:

```js{7-12}
{
  "projects": {
    "<YOUR_PROJECT_NAME>": {
      "architect": {
        "build": {
          "options": {
            "statsJson": true,
            "sourceMap": {
              "scripts": true,
              "styles": true,
              "vendor": true
            }
          }
        }
      }
    }
  }
}
```

`styles` and `vendor` are optional. Leave them out if you only care about your own scripts.

## 3. Build, then run the report

Build your project first. Then create the report with the command line or from a script.

### Command line

Add a script to `package.json`:

```json
{
	"scripts": {
		"analyze": "sampark-lens-angular"
	}
}
```

Run it with:

```bash
npm run analyze
```

| Option                  | Purpose                                    | Repeatable |
| ----------------------- | ------------------------------------------ | ---------- |
| `--config=<path>`       | Path to the Angular CLI configuration file | No         |
| `--projects=<name>`     | Project to analyze                         | Yes        |
| `--include=<pattern>`   | Output files to include                    | Yes        |
| `--exclude=<pattern>`   | Output files to leave out                  | Yes        |
| `--format=<format>`     | `html` or `json`                           | Yes        |
| `--filename=<filename>` | Name of the report file                    | No         |
| `--outputDir=<dirname>` | Folder for the report                      | No         |
| `--no-open`             | Do not open the report after it is created | No         |
| `--deep`                | Read the source maps of dependencies       | No         |
| `--sources`             | Include source code in the report          | No         |
| `--gzip`                | Calculate GZIP sizes                       | No         |
| `--brotli`              | Calculate Brotli sizes                     | No         |

### Script

Create `sampark-lens.mjs`:

```js
import SamparkLens from 'sampark-lens/angular';

SamparkLens();
```

Run it with:

```bash
node sampark-lens.mjs
```

## Angular options

These options are available in addition to the shared [configuration](/configuration).

### `config`

- **Type:** `string`
- **Default:** `'angular.json'`

Path to the Angular CLI configuration file.

### `projects`

- **Type:** `Array<string>`
- **Default:** all projects in `angular.json`

Projects to analyze.

### `include`

- **Type:** `Array<RegExp>` | `null`
- **Default:** `null`

Output files to include in the report. Command-line values are escaped and turned into regular expressions. A leading `^`
and a trailing `$` keep their meaning:

```bash
sampark-lens-angular --include=.js$
```

### `exclude`

- **Type:** `Array<RegExp>` | `null`
- **Default:** `null`

Output files to leave out. Files that end in `.map` or `.d.ts` are always left out.

```bash
sampark-lens-angular --exclude=.css$
```
