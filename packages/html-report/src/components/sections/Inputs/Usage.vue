<template>
	<Collapsible
		v-if="parentAssets.length"
		v-model="show"
	>
		<template #title>Usage</template>
		<template #description>What was kept in the selected output file</template>

		<div class="mb-2 flex flex-wrap items-center gap-3">
			<span class="text-base font-semibold">Usage in</span>

			<BaseSelect
				v-model="usedIn"
				:options="parentAssets"
			/>

			<BaseButton
				:link="true"
				:href="router.getUrl('assets/details', { item: usedIn })"
			>
				Asset details
			</BaseButton>
		</div>

		<h4 class="mt-4 mb-4 text-lg font-semibold text-ink">Size</h4>

		<div class="overflow-hidden rounded-xl border border-line shadow-card">
			<table class="w-full table-fixed text-left text-sm">
				<colgroup>
					<col style="width: clamp(130px, 34vw, 210px)" />
					<col style="width: 100%" />
				</colgroup>

				<tbody class="text-ink-soft">
					<tr>
						<td class="border-r border-r-line bg-sunken p-3 font-medium sm:whitespace-nowrap">Bundled size</td>
						<td class="p-3 font-normal">{{ formatSize(chunk!.uncompressed) }}</td>
					</tr>
					<tr class="border-t border-line">
						<td class="border-r border-r-line bg-sunken p-3 font-medium sm:whitespace-nowrap">Approx. GZIP size</td>
						<td class="p-3 font-normal">
							{{ report!.metadata.gzip ? formatSize(chunk!.gzip!) : '-' }}
						</td>
					</tr>
					<tr class="border-t border-line">
						<td class="border-r border-r-line bg-sunken p-3 font-medium sm:whitespace-nowrap">Approx. Brotli size</td>
						<td class="p-3 font-normal">
							{{ report!.metadata.brotli ? formatSize(chunk!.brotli!) : '-' }}
						</td>
					</tr>
				</tbody>
			</table>
		</div>

		<DependencyTree :name />
		<SourceCode :name />
	</Collapsible>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { router } from '@/router.js';
import { getChunkResource, report } from '@/report.js';
import { formatSize } from '@/format.js';
import BaseButton from '@components/common/Button.vue';
import BaseSelect from '@components/common/Select.vue';
import Collapsible from '@/components/common/Collapsible.vue';
import DependencyTree from './DependencyTree.vue';
import SourceCode from './SourceCode.vue';
import type { ChunkResource } from 'sampark-lens';

interface Props {
	name: string;
}

const props = defineProps<Props>();

const show = computed(router.computedQuery('usage', false));

const parentAssets = computed(() => {
	return report
		.value!.resources.filter(
			(resource): resource is ChunkResource => resource.kind === 'chunk' && resource.name === props.name
		)
		.map(resource => ({
			label: resource.parent!,
			value: resource.parent!
		}));
});

const usedIn = computed(router.computedQuery('usedIn', parentAssets.value[0]?.value || ''));

const chunk = computed(() => (usedIn.value && getChunkResource(props.name, usedIn.value)) || null);
</script>
