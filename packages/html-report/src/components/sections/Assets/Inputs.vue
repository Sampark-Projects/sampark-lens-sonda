<template>
	<Collapsible
		v-if="inputs.length"
		v-model="show"
		class="mt-4"
	>
		<template #title>Source files</template>
		<template #description>Files that ended up in this output file</template>

		<div class="rounded-xl border border-line shadow-card">
			<table class="w-full table-fixed text-left text-sm">
				<tbody class="text-ink">
					<tr
						v-for="(input, index) in inputs"
						:key="input"
						class="border-line [&:not(:first-child)]:border-t"
					>
						<td class="p-3 font-normal">
							<span class="mr-2 select-none">{{ index + 1 }}.</span>
							<a
								:href="router.getUrl('inputs/details', { item: input })"
								class="break-all text-link"
							>
								{{ formatPath(input) }}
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
import { formatPath } from '@/format';
import { router } from '@/router.js';
import Collapsible from '@/components/common/Collapsible.vue';

interface Props {
	name: string;
	inputs: string[];
}

defineProps<Props>();
const show = computed(router.computedQuery('inputs', false));
</script>
