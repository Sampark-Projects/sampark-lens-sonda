// Puts the real addresses in place of the TODO values. The Dockerfile runs it on its own copy, so the repository stays as it is.
import { readFileSync, writeFileSync } from 'node:fs';

const { SITE_URL = '', REPO_URL = '', SUPPORT_EMAIL = '' } = process.env;
const site = SITE_URL.replace(/\/+$/, '');
const stop = message => { console.error(message); process.exit(1); };
if (!/^https?:\/\/[^/\s]+/.test(site)) stop('Set SITE_URL to the address of the website, for example https://lens.example.com');
if (!/^https:\/\/[^/\s]+\/\S+/.test(REPO_URL)) stop('Set REPO_URL to the address of the repository');
if (!/^\S+@\S+\.\S+$/.test(SUPPORT_EMAIL)) stop('Set SUPPORT_EMAIL to the address that users can write to');

const files = [
	'brand.config.json',
	'README.md',
	'docs/features/json-report.md',
	'docs/public/demo.html',
	'packages/sampark-lens/README.md',
	'packages/sampark-lens/package.json',
	'packages/sampark-unplugin-sourcemaps/package.json'
];
for (const file of files) {
	const text = readFileSync(file, 'utf8')
		.replaceAll('https://github.com/TODO_GITHUB_ORG/sampark-lens', REPO_URL.replace(/(\.git)?\/*$/, ''))
		.replaceAll('https://TODO_WEBSITE', site)
		.replaceAll('TODO_EMAIL', SUPPORT_EMAIL);
	if (text.includes('TODO_WEBSITE') || text.includes('TODO_GITHUB_ORG')) stop(`A TODO value is left in ${file}`);
	writeFileSync(file, text);
}
console.log(`Website: ${site}\nRepository: ${REPO_URL}\nEmail: ${SUPPORT_EMAIL}`);
