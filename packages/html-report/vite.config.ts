import { defineConfig, type Plugin } from 'vite';
import vue from '@vitejs/plugin-vue';
import tailwindcss from '@tailwindcss/vite';
import { viteSingleFile } from 'vite-plugin-singlefile';
import { fileURLToPath } from 'url';
import brand from '../../brand.config.json' with { type: 'json' };

/**
 * Fills the brand placeholders in `index.html` with the values from `brand.config.json`.
 */
function brandHtml(): Plugin {
	return {
		name: 'brand-html',
		transformIndexHtml: {
			order: 'pre',
			handler: html =>
				html
					.replaceAll('%BRAND_NAME%', brand.productName)
					.replaceAll('%BRAND_PRIMARY%', brand.colors.primary)
					.replaceAll('%BRAND_ACCENT%', brand.colors.accent)
					.replaceAll('%BRAND_PRIMARY_URI%', encodeURIComponent(brand.colors.primary))
					.replaceAll('%BRAND_ACCENT_URI%', encodeURIComponent(brand.colors.accent))
		}
	};
}

export default defineConfig({
	plugins: [brandHtml(), vue(), tailwindcss(), viteSingleFile()],
	build: {
		modulePreload: false,
		target: 'esnext'
	},
	esbuild: {
		legalComments: 'none'
	},
	resolve: {
		alias: {
			'@': fileURLToPath(new URL('./src', import.meta.url)),
			'@components': fileURLToPath(new URL('./src/components', import.meta.url)),
			'@icon': fileURLToPath(new URL('./src/components/icon', import.meta.url)),
			'@layout': fileURLToPath(new URL('./src/components/layout', import.meta.url))
		}
	}
});
