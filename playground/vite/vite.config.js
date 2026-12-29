import { resolve } from 'path';
import { defineConfig } from 'vite';
import SamparkLens from 'sampark-lens/vite';

export default defineConfig({
	plugins: [
		SamparkLens({
			format: 'html'
		})
	],
	build: {
		lib: {
			entry: resolve(import.meta.dirname, 'src/index.ts'),
			formats: ['es', 'cjs']
		},
		sourcemap: true
	}
});
