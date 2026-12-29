<template>
	<nav
		class="flex items-center justify-between gap-4 text-ink-soft"
		aria-label="Breadcrumb"
	>
		<ol class="inline-flex min-w-0 items-center gap-1.5">
			<template
				v-for="(part, index) in parts"
				:key="index"
			>
				<li v-if="index !== 0">
					<span
						aria-hidden="true"
						class="text-ink-faint"
						>/</span
					>
				</li>

				<li v-if="index !== parts.length - 1">
					<a
						:href="part.url"
						class="rounded-lg px-2 py-1 text-sm font-medium text-ink text-link whitespace-nowrap"
					>
						{{ part.name }}
					</a>
				</li>

				<li
					v-else
					aria-current="page"
					class="truncate px-2 py-1 text-ink-soft"
				>
					{{ part.name }}
				</li>
			</template>
		</ol>

		<p
			v-if="generatedAt"
			class="hidden shrink-0 text-sm text-ink-faint md:block"
		>
			<span class="font-medium text-ink-soft">Generated</span>
			{{ generatedAt }}
		</p>
	</nav>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { formatDateTime } from '@/format.js';
import { report } from '@/report.js';
import { router } from '@/router.js';

const PAGE_NAMES: Record<string, string> = {
	treemap: 'Size map',
	connections: 'Import graph',
	assets: 'Output files',
	inputs: 'Source files',
	dependencies: 'Packages'
};

const parts = computed(() => {
	const parts = [{ name: 'Overview', url: router.getUrl('') }];

	const route = router.path.split('/')[0];
	const itemId = router.query.item;

	if (route) {
		parts.push({ name: PAGE_NAMES[route] ?? capitalize(route), url: router.getUrl(route) });
	}

	if (route && itemId) {
		parts.push({ name: itemId, url: router.getUrl(route, { id: itemId }) });
	}

	return parts;
});

function capitalize(title: string): string {
	return title.charAt(0).toUpperCase() + title.slice(1);
}

const generatedAt = computed(() => {
	const value = report.value?.metadata.generatedAt;

	return value ? formatDateTime(value) : null;
});
</script>
