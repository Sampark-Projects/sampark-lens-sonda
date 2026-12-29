import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const htmlDist = resolve(import.meta.dirname, '../dist');
const samparkLensDist = resolve(import.meta.dirname, '../../sampark-lens/dist');
const docsPublic = resolve(import.meta.dirname, '../../../docs/public');

const root = resolve(import.meta.dirname, '../../..');

const files = [
	{
		from: resolve(root, 'THIRD_PARTY_NOTICES.md'),
		to: resolve(samparkLensDist, 'THIRD_PARTY_NOTICES.md')
	},
	{
		from: resolve(htmlDist, 'index.html'),
		to: resolve(samparkLensDist, 'index.html')
	},
	{
		from: resolve(htmlDist, 'index.html'),
		to: resolve(docsPublic, 'demo.html')
	},
	{
		from: resolve(htmlDist, 'sample_data.json'),
		to: resolve(docsPublic, 'sample_data.json')
	}
];

for (const { from, to } of files) {
	mkdirSync(dirname(to), { recursive: true });
	copyFileSync(from, to);
}

console.log('Copied html-report build artifacts to sampark-lens/dist and docs/public');
