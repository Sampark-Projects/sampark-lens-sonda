import { defineConfig } from 'rolldown';
import SamparkLens from 'sampark-lens/rolldown';

export default defineConfig({
	input: 'src/index.ts',
	output: {
		dir: 'dist',
		sourcemap: true,
		format: 'es',
		minify: true
	},
	plugins: [
		SamparkLens({
			format: 'html',
			open: 'html'
		})
	]
});
