<template>
	<div
		v-if="open"
		class="fixed inset-0 z-30 bg-ink/50 lg:hidden dark:bg-canvas/70"
		@click="() => (open = false)"
	></div>

	<aside
		:class="open ? 'visible translate-x-0' : 'invisible -translate-x-full lg:visible lg:translate-x-0'"
		class="fixed inset-y-0 left-0 z-40 flex w-64 shrink-0 flex-col overflow-y-auto bg-nav px-3 py-4 transition-[translate,visibility] duration-200 lg:static"
		aria-label="Sidebar"
		@keydown.esc="() => (open = false)"
	>
		<div class="flex items-start justify-between">
			<a
				:href="brand.website"
				target="_blank"
				class="flex min-w-0 items-center gap-3 rounded-lg px-2 py-1"
			>
				<BrandMark
					:size="34"
					inverted
					class="shrink-0"
				/>

				<span class="min-w-0">
					<span class="block text-base/5 font-semibold tracking-tight text-on-brand">{{ brand.productName }}</span>
					<span class="block text-xs/5 text-balance text-on-brand-soft">{{ brand.tagline }}</span>
				</span>
			</a>

			<button
				type="button"
				aria-label="Close menu"
				class="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-on-brand-soft hover:text-on-brand lg:hidden"
				@click="() => (open = false)"
			>
				<IconX :size="18" />
			</button>
		</div>

		<ul class="-ml-3 mt-4 flex flex-col gap-0.5 font-medium">
			<li
				v-for="item in items"
				:key="item.title"
			>
				<p
					v-if="item.group"
					class="mt-4 mb-1.5 px-3 text-[11px] font-semibold tracking-wider text-on-brand-soft/80 uppercase"
				>
					{{ item.group }}
				</p>

				<a
					:href="router.getUrl(item.link)"
					:aria-current="router.isActive(item.link) ? 'page' : undefined"
					:class="
						router.isActive(item.link)
							? 'border-accent bg-on-brand/10 text-on-brand'
							: 'border-transparent text-on-brand-soft hover:bg-on-brand/7 hover:text-on-brand'
					"
					class="group flex items-center gap-3 rounded-r-lg border-l-3 px-3 py-2.5 transition-colors duration-150"
					@click="() => (open = false)"
				>
					<component
						:is="item.icon"
						:size="18"
						:class="router.isActive(item.link) ? 'text-accent' : ''"
						class="shrink-0 transition-[scale] duration-150 group-hover:scale-115"
					/>
					<span class="grow truncate">{{ item.title }}</span>
					<span
						v-if="item.count !== undefined"
						class="text-xs tabular-nums"
					>
						{{ item.count }}
					</span>
				</a>
			</li>
		</ul>
	</aside>
</template>

<script setup lang="ts">
import { computed, type Component } from 'vue';
import { assets, sources, report } from '@/report.js';
import { brand } from '@/brand.js';
import { router } from '@/router.js';
import BrandMark from '@layout/BrandMark.vue';
import IconX from '@icon/X.vue';
import IconHome from '@icon/Home.vue';
import IconGrid from '@icon/Grid.vue';
import IconWorkflow from '@icon/Workflow.vue';
import IconBoxes from '@icon/Boxes.vue';
import IconFileInput from '@icon/FileInput.vue';
import IconShare2 from '@icon/Share2.vue';
import IconCircleAlert from '@icon/CircleAlert.vue';

interface Link {
	title: string;
	link: string;
	icon: Component;
	count?: number;
	/** Heading shown above the item, when it starts a group. */
	group?: string;
}

const open = defineModel<boolean>({ default: false });

const items = computed<Array<Link>>(() => [
	{
		title: 'Overview',
		group: 'Bundle',
		link: '',
		icon: IconHome
	},
	{
		title: 'Size map',
		link: 'treemap',
		icon: IconGrid
	},
	{
		title: 'Import graph',
		link: 'connections',
		icon: IconWorkflow
	},
	{
		title: 'Output files',
		group: 'Files',
		link: 'assets',
		icon: IconBoxes,
		count: Object.values(assets.value).length
	},
	{
		title: 'Source files',
		link: 'inputs',
		icon: IconFileInput,
		count: Object.values(sources.value).length
	},
	{
		title: 'Packages',
		link: 'dependencies',
		icon: IconShare2,
		count: Object.values(report.value!.dependencies).length
	},
	{
		title: 'Issues',
		group: 'Health',
		link: 'issues',
		icon: IconCircleAlert,
		count: report.value!.issues.length
	}
]);
</script>
