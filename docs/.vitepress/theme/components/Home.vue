<template>
	<div class="home">
		<section class="hero">
			<div class="copy">
				<h1>{{ brand.tagline }}</h1>

				<p class="lead">
					{{ brand.productName }} reads the source maps of your finished build and shows how much space each file takes,
					and why it is there.
				</p>

				<div class="actions">
					<a
						class="button primary"
						href="/getting-started"
						>Get started</a
					>
					<a
						class="button"
						href="/demo.html"
						target="_blank"
						>Open the demo report</a
					>
				</div>

				<pre class="install"><code>npm install -D {{ brand.packageName }}</code></pre>
			</div>

			<a
				class="shot"
				href="/demo.html"
				target="_blank"
			>
				<img
					class="light-only"
					src="/report-light.png"
					alt="Report with a size map of a JavaScript bundle"
				/>
				<img
					class="dark-only"
					src="/report-dark.png"
					alt="Report with a size map of a JavaScript bundle"
				/>
			</a>
		</section>

		<section class="answers">
			<h2>Questions it answers</h2>

			<dl>
				<div
					v-for="answer in answers"
					:key="answer.question"
				>
					<dt>{{ answer.question }}</dt>
					<dd>
						{{ answer.text }}
						<a :href="answer.link">{{ answer.label }}</a>
					</dd>
				</div>
			</dl>
		</section>

		<section class="tools">
			<h2>Works with your build</h2>

			<ul>
				<li
					v-for="tool in tools"
					:key="tool.link"
				>
					<a :href="tool.link">{{ tool.name }}</a>
				</li>
			</ul>

			<p>{{ brand.productName }} is not affiliated with or endorsed by the projects listed here.</p>
		</section>
	</div>
</template>

<script setup lang="ts">
import brand from '../../../../brand.config.json';

const answers = [
	{
		question: 'What takes up the space?',
		text: 'The size map draws every file in proportion to its size after tree-shaking and minification.',
		label: 'Read the size map',
		link: '/features/treemap-graph'
	},
	{
		question: 'Why is this file here?',
		text: 'The dependency tree follows each import from the entry point down to the file.',
		label: 'Trace a file',
		link: '/features/dependency-tree'
	},
	{
		question: 'What will users download?',
		text: 'GZIP and Brotli sizes come with estimated download times.',
		label: 'Compare sizes',
		link: '/features/compression-sizes'
	},
	{
		question: 'Can CI check it?',
		text: 'The JSON report holds the same data as the HTML report, ready for your scripts.',
		label: 'Use the JSON report',
		link: '/features/json-report'
	}
];

const tools = [
	{ name: 'Vite', link: '/bundlers/vite' },
	{ name: 'Rollup', link: '/bundlers/rollup' },
	{ name: 'Rolldown', link: '/bundlers/rolldown' },
	{ name: 'esbuild', link: '/bundlers/esbuild' },
	{ name: 'webpack', link: '/bundlers/webpack' },
	{ name: 'Rspack', link: '/bundlers/rspack' },
	{ name: 'Next.js', link: '/frameworks/nextjs' },
	{ name: 'Nuxt', link: '/frameworks/nuxt' },
	{ name: 'Astro', link: '/frameworks/astro' },
	{ name: 'SvelteKit', link: '/frameworks/sveltekit' },
	{ name: 'Angular CLI', link: '/frameworks/angular-cli' }
];
</script>

<style scoped>
.home {
	max-width: 1200px;
	margin: 0 auto;
	padding: 0 24px 72px;
}

.home a {
	text-decoration: none;
}

.home dd {
	margin: 0;
}

.home ul {
	padding: 0;
	list-style: none;
}

.home li {
	margin: 0;
}

h1 {
	font-size: clamp(2.5rem, 5.2vw, 4rem);
	line-height: 1.05;
	font-weight: 700;
	letter-spacing: -0.035em;
	text-wrap: balance;
}

h2 {
	font-size: 1.75rem;
	line-height: 1.2;
	font-weight: 650;
	letter-spacing: -0.02em;
}

.hero {
	display: grid;
	gap: 40px;
	align-items: center;
	padding: 56px 0 72px;
}

.lead {
	max-width: 46ch;
	margin-top: 20px;
	font-size: 1.125rem;
	line-height: 1.6;
	color: var(--vp-c-text-2);
}

.actions {
	display: flex;
	flex-wrap: wrap;
	gap: 12px;
	margin-top: 28px;
}

.button {
	padding: 11px 20px;
	border: 1px solid var(--vp-c-divider);
	border-radius: 8px;
	font-weight: 600;
	color: var(--vp-c-text-1);
	transition:
		border-color 0.15s ease,
		background-color 0.15s ease;
}

.button:hover {
	border-color: var(--vp-c-brand-1);
}

.button.primary {
	border-color: transparent;
	background: var(--vp-button-brand-bg);
	color: #fff;
}

.button.primary:hover {
	background: var(--vp-button-brand-hover-bg);
}

.install {
	display: inline-block;
	max-width: 100%;
	margin-top: 24px;
	overflow-x: auto;
	font-family: var(--vp-font-family-mono);
	font-size: 14px;
	color: var(--vp-c-text-2);
}

.shot {
	display: block;
	min-width: 0;
}

.shot img {
	width: 100%;
	border: 1px solid var(--vp-c-divider);
	border-radius: 12px;
	box-shadow: 0 24px 48px -24px rgb(15 27 61 / 0.35);
}

.dark-only {
	display: none;
}

:global(.dark .home .light-only) {
	display: none;
}

:global(.dark .home .dark-only) {
	display: block;
}

.answers dl {
	margin-top: 24px;
	border-top: 1px solid var(--vp-c-divider);
}

.answers dl > div {
	display: grid;
	gap: 4px 32px;
	padding: 20px 0;
	border-bottom: 1px solid var(--vp-c-divider);
}

.answers dt {
	font-size: 1.125rem;
	font-weight: 600;
}

.answers dd {
	max-width: 62ch;
	line-height: 1.6;
	color: var(--vp-c-text-2);
}

.answers a {
	font-weight: 500;
	color: var(--vp-c-brand-1);
	white-space: nowrap;
}

.home .answers a:hover {
	text-decoration: underline;
}

.tools {
	margin-top: 64px;
}

.tools ul {
	display: flex;
	flex-wrap: wrap;
	gap: 10px;
	margin-top: 20px;
}

.tools li a {
	display: block;
	padding: 9px 16px;
	border-radius: 8px;
	background: var(--vp-c-bg-soft);
	font-weight: 500;
	transition: color 0.15s ease;
}

.tools li a:hover {
	color: var(--vp-c-brand-1);
}

.tools p {
	margin-top: 20px;
	font-size: 14px;
	color: var(--vp-c-text-3);
}

@media (min-width: 960px) {
	.hero {
		grid-template-columns: 5fr 7fr;
		padding: 88px 0 104px;
	}

	.answers dl > div {
		grid-template-columns: 5fr 7fr;
	}
}
</style>
