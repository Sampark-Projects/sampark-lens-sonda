<template>
	<Collapsible
		v-if="imports.length"
		v-model="show"
	>
		<template #title>Imports</template>
		<template #description>Files that this file imports</template>

		<div class="max-h-[475px] overflow-y-scroll rounded-xl border border-line shadow-card">
			<table class="w-full table-fixed text-left text-sm">
				<tbody class="text-ink">
					<tr
						v-for="(item, index) in imports"
						:key="item.target"
						class="border-line [&:not(:first-child)]:border-t"
					>
						<td class="p-3 font-normal">
							<span class="mr-2 select-none">{{ index + 1 }}.</span>
							<a
								:href="router.getUrl('inputs/details', { item: item.target })"
								class="break-all text-link"
							>
								<template v-if="item.original">
									{{ item.original }} <span class="text-ink-soft">({{ item.target }})</span>
								</template>

								<template v-else>
									{{ item.target }}
								</template>
							</a>
						</td>
					</tr>
				</tbody>
			</table>
		</div>
	</Collapsible>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { router } from '@/router.js';
import { report } from '@/report.js';
import Collapsible from '@/components/common/Collapsible.vue';

interface Props {
	name: string;
}

const props = defineProps<Props>();
const show = computed(router.computedQuery('imports', false));
const imports = computed(() =>
	report.value!.connections.filter(({ kind, source }) => {
		return kind !== 'sourcemap' && kind !== 'entrypoint' && source === props.name;
	})
);
</script>
