import { build } from 'esbuild';
import SamparkLens from 'sampark-lens/esbuild';

build({
	entryPoints: ['src/index.js'],
	outdir: 'dist',
	format: 'esm',
	bundle: true,
	sourcemap: true,
	minify: true,
	metafile: true,
	logLevel: 'info',
	plugins: [
		SamparkLens({
			format: 'html'
		})
	]
});
