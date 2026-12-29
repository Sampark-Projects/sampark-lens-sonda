<template>
	<div class="flex max-w-4xl flex-col">
		<PageHeader>
			<template #title>{{ brand.licensesLabel }}</template>
			<template #description>License terms for this report and the open-source software it includes.</template>
		</PageHeader>

		<section class="rounded-xl border border-line bg-surface p-5 shadow-card">
			<h2 class="text-base font-semibold">License</h2>
			<pre class="mt-3 font-sans text-sm/6 break-words whitespace-pre-wrap text-ink-soft">{{ license }}</pre>
		</section>

		<section class="mt-4 rounded-xl border border-line bg-surface p-5 shadow-card">
			<h2 class="text-base font-semibold">Third-party notices</h2>
			<pre class="mt-3 font-sans text-sm/6 break-words whitespace-pre-wrap text-ink-soft">{{ notices }}</pre>
		</section>
	</div>
</template>

<script setup lang="ts">
import { brand } from '@/brand.js';
import PageHeader from '@layout/PageHeader.vue';

// License texts come straight from the repository files, never from `brand.config.json`.
import license from '../../../sampark-lens/LICENSE.md?raw';
import notices from '../../../../THIRD_PARTY_NOTICES.md?raw';
</script>
