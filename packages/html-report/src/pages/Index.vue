<template>
	<div class="flex max-w-6xl flex-col">
		<PageHeader>
			<template #title>Your bundle at a glance</template>
			<template #description>What your build produced, and what takes up the most space.</template>
		</PageHeader>

		<Alert
			v-if="!hasChunks"
			variant="warning"
		>
			<template #header>
				<p>Have you enabled source maps in the bundler configuration?</p>
			</template>

			<template #body>
				<p>
					It appears that source map generation was not enabled, causing the report to omit a lot of information.
					<span class="font-semibold">Please enable source maps and rebuild your project.</span>
				</p>

				<p class="mt-2">
					For more information, refer to the
					<a
						class="underline"
						:href="brand.website"
						>documentation</a
					>.
				</p>
			</template>
		</Alert>

		<section
			class="grid items-center gap-8 rounded-3xl border border-line bg-surface p-6 shadow-card sm:p-8 lg:grid-cols-[17rem_1fr]"
			aria-label="Output by type"
		>
			<a
				:href="total.href"
				:class="total.size === 0 ? 'pointer-events-none' : ''"
				:tabindex="total.size === 0 ? -1 : 0"
				class="group relative mx-auto block size-64 rounded-full"
			>
				<svg
					viewBox="0 0 120 120"
					class="size-full -rotate-90"
					aria-hidden="true"
				>
					<circle
						cx="60"
						cy="60"
						r="50"
						fill="none"
						stroke-width="13"
						class="stroke-sunken"
					/>
					<circle
						v-for="slice in slices"
						:key="slice.type"
						cx="60"
						cy="60"
						r="50"
						fill="none"
						stroke-width="13"
						pathLength="100"
						:stroke-dasharray="`${slice.length} ${100 - slice.length}`"
						:stroke-dashoffset="-slice.start"
						:style="{ stroke: TYPE_COLORS[slice.type], '--slice': slice.length }"
						class="slice"
					/>
				</svg>

				<span class="absolute inset-0 flex flex-col items-center justify-center text-center">
					<span class="text-xs text-ink-soft">{{ total.label }}</span>
					<span class="text-2xl font-semibold tracking-tight tabular-nums group-hover:text-brand-ink">{{
						formatSize(total.size)
					}}</span>
					<span class="text-xs text-ink-faint tabular-nums">{{ formatCount(total.count) }}</span>
				</span>
			</a>

			<ul class="divide-y divide-line">
				<li
					v-for="(type, index) in fileTypes"
					:key="type.type"
					:style="{ animationDelay: `${index * 45}ms` }"
					class="rise"
				>
					<a
						:href="type.href"
						:tabindex="type.size === 0 ? -1 : 0"
						:class="type.size === 0 ? 'pointer-events-none opacity-45' : 'hover:bg-sunken'"
						class="flex items-center gap-3 rounded-lg px-2 py-3 transition-colors duration-150 sm:gap-4"
					>
						<span
							class="flex size-9 shrink-0 items-center justify-center rounded-lg text-surface"
							:style="{ background: TYPE_COLORS[type.type] }"
						>
							<component
								:is="type.icon"
								:size="20"
							/>
						</span>
						<span class="min-w-0 grow">
							<span class="block font-medium text-ink">{{ type.label }}</span>
							<span class="block text-xs text-ink-faint tabular-nums">{{ formatCount(type.count) }}</span>
						</span>
						<span class="w-12 shrink-0 text-right text-ink-soft tabular-nums">{{ getShare(type.size) }}</span>
						<span class="w-24 shrink-0 text-right font-semibold tabular-nums">{{ formatSize(type.size) }}</span>
					</a>
				</li>
			</ul>
		</section>
	</div>
</template>

<script setup lang="ts">
import { computed, type Component } from 'vue';
import PageHeader from '@layout/PageHeader.vue';
import { brand } from '@/brand.js';
import { router } from '@/router.js';
import { assets, report } from '@/report.js';
import { formatSize } from '@/format.js';
import Alert from '@/components/common/Alert.vue';
import IconBox from '@icon/Box.vue';
import IconCode from '@icon/Code.vue';
import IconBrush from '@icon/Brush.vue';
import IconImage from '@icon/Image.vue';
import IconTypeOutline from '@icon/TypeOutline.vue';
import IconComponent from '@icon/Component.vue';
import IconFileQuestion from '@icon/FileQuestion.vue';
import type { FileType } from 'sampark-lens';

interface AssetType {
	type: FileType | 'all';
	label: string;
	icon: Component;
	href: string;
	size: number;
	count: number;
}

const TYPE_COLORS: Record<AssetType['type'], string> = {
	all: 'var(--color-ink-soft)',
	script: 'var(--color-chart-1)',
	style: 'var(--color-chart-2)',
	image: 'var(--color-chart-3)',
	font: 'var(--color-chart-4)',
	component: 'var(--color-chart-5)',
	other: 'var(--color-chart-6)'
};

const ASSET_TYPES: Record<FileType | 'all', AssetType> = {
	all: {
		type: 'all',
		label: 'Total size',
		icon: IconBox,
		href: router.getUrl('treemap'),
		size: 0,
		count: 0
	},
	script: {
		type: 'script',
		label: 'JavaScript',
		icon: IconCode,
		href: router.getUrl('treemap', { types: 'script' }),
		size: 0,
		count: 0
	},
	style: {
		type: 'style',
		label: 'CSS',
		icon: IconBrush,
		href: router.getUrl('treemap', { types: 'style' }),
		size: 0,
		count: 0
	},
	image: {
		type: 'image',
		label: 'Image',
		icon: IconImage,
		href: router.getUrl('treemap', { types: 'image' }),
		size: 0,
		count: 0
	},
	font: {
		type: 'font',
		label: 'Font',
		icon: IconTypeOutline,
		href: router.getUrl('treemap', { types: 'font' }),
		size: 0,
		count: 0
	},
	component: {
		type: 'component',
		label: 'Component',
		icon: IconComponent,
		href: router.getUrl('treemap', { types: 'component' }),
		size: 0,
		count: 0
	},
	other: {
		type: 'other',
		label: 'Other',
		icon: IconFileQuestion,
		href: router.getUrl('treemap', { types: 'other' }),
		size: 0,
		count: 0
	}
};

const types = computed(() => {
	const countedTypes = Object.values(assets.value).reduce((acc, asset) => {
		acc[asset.type].size += asset.uncompressed;
		acc[asset.type].count += 1;

		acc.all.size += asset.uncompressed;
		acc.all.count += 1;

		return acc;
	}, ASSET_TYPES);

	return Object.values(countedTypes);
});

const total = computed(() => types.value.find(type => type.type === 'all')!);
const fileTypes = computed(() => types.value.filter(type => type.type !== 'all'));
const slices = computed(() => {
	let start = 0;

	return fileTypes.value
		.filter(type => type.size > 0)
		.map(type => {
			const length = (type.size / total.value.size) * 100;
			const slice = { type: type.type, start, length };

			start += length;

			return slice;
		});
});

function getShare(size: number): string {
	return total.value.size ? `${Math.round((size / total.value.size) * 100)}%` : '0%';
}

function formatCount(count: number): string {
	return `${count} ${count === 1 ? 'file' : 'files'}`;
}

const hasChunks = computed(() => report.value!.resources.some(resource => resource.kind === 'chunk'));
</script>

<style scoped>
.slice {
	animation: draw 700ms cubic-bezier(0.22, 1, 0.36, 1) backwards;
}

.rise {
	animation: rise 320ms ease-out backwards;
}

@keyframes draw {
	from {
		stroke-dasharray: 0 100;
	}
}

@keyframes rise {
	from {
		opacity: 0;
		translate: 0 8px;
	}
}
</style>
