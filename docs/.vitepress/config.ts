import { defineConfig } from 'vitepress';
import brand from '../../brand.config.json' with { type: 'json' };

const licensesLink = `<a href="/licenses">${brand.licensesLabel}</a>`;

// https://vitepress.dev/reference/site-config
export default defineConfig({
	lang: 'en-US',
	title: brand.productName,
	titleTemplate: `:title | ${brand.productName}`,
	description: brand.description,
	srcExclude: ['parts/**'],
	head: [
		['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }],
		['link', { rel: 'alternate icon', href: '/favicon.ico' }],
		['meta', { name: 'theme-color', content: brand.colors.primary }],
		['meta', { property: 'og:title', content: brand.productName }],
		['meta', { property: 'og:description', content: brand.description }],
		['meta', { property: 'og:type', content: 'website' }],
		['meta', { property: 'og:image', content: brand.website + '/og-image.png' }],
		['meta', { name: 'twitter:card', content: 'summary_large_image' }],
		['meta', { name: 'twitter:image', content: brand.website + '/og-image.png' }],
		['style', {}, `:root{--brand-primary:${brand.colors.primary};--brand-accent:${brand.colors.accent}}`]
	],
	sitemap: {
		hostname: brand.website
	},
	themeConfig: {
		// https://vitepress.dev/reference/default-theme-config
		logo: { light: '/logo.svg', dark: '/logo-dark.svg', alt: '' },

		nav: [
			{ text: 'Docs', link: '/introduction', activeMatch: '^/(?!$)' },
			{ text: 'Demo report', link: '/demo.html', target: '_blank' }
		],

		sidebar: [
			{
				text: 'Start here',
				items: [
					{ text: 'What is Sampark Lens?', link: '/introduction' },
					{ text: 'Getting started', link: '/getting-started' },
					{ text: 'Configuration', link: '/configuration' },
					{ text: 'Troubleshooting', link: '/troubleshooting' }
				]
			},
			{
				text: 'Read the report',
				items: [
					{ text: 'Size map', link: '/features/treemap-graph' },
					{ text: 'Dependency tree', link: '/features/dependency-tree' },
					{ text: 'Compression sizes', link: '/features/compression-sizes' },
					{ text: 'Inspect code', link: '/features/used-code' },
					{ text: 'Deep view', link: '/features/deep-view' },
					{ text: 'Dependency warnings', link: '/features/dependency-warnings' },
					{ text: 'JSON report', link: '/features/json-report' }
				]
			},
			{
				text: 'Frameworks',
				items: [
					{ text: 'Next.js', link: '/frameworks/nextjs' },
					{ text: 'Nuxt', link: '/frameworks/nuxt' },
					{ text: 'Astro', link: '/frameworks/astro' },
					{ text: 'SvelteKit', link: '/frameworks/sveltekit' },
					{ text: 'Angular CLI', link: '/frameworks/angular-cli' }
				]
			},
			{
				text: 'Bundlers',
				items: [
					{ text: 'Vite', link: '/bundlers/vite' },
					{ text: 'Rollup', link: '/bundlers/rollup' },
					{ text: 'Rolldown', link: '/bundlers/rolldown' },
					{ text: 'esbuild', link: '/bundlers/esbuild' },
					{ text: 'webpack', link: '/bundlers/webpack' },
					{ text: 'Rspack', link: '/bundlers/rspack' }
				]
			}
		],

		socialLinks: [{ icon: 'github', link: brand.repository }],

		editLink: {
			pattern: `${brand.repository}/edit/main/docs/:path`,
			text: 'Edit this page'
		},

		footer: {
			message: brand.footer,
			copyright: licensesLink
		}
	}
});
