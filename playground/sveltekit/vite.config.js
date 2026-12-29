import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import SamparkLens from 'sampark-lens/sveltekit';

export default defineConfig({
	build: {
		sourcemap: true
	},
	plugins: [
		sveltekit(),
		SamparkLens({
			format: 'html',
			server: true
		})
	]
});
