<template>
	<Collapsible
		v-if="dependencies!.length"
		v-model="show"
	>
		<template #title>Packages</template>
		<template #description>Packages that ended up in this output file</template>

		<div class="rounded-xl border border-line shadow-card">
			<table class="w-full table-fixed text-left text-sm">
				<tbody class="text-ink">
					<tr
						v-for="(dependency, index) in dependencies"
						:key="dependency"
						class="border-line not-first:border-t"
					>
						<td class="p-3 font-normal">
							<span class="mr-2 select-none">{{ index + 1 }}.</span>
							<a
								:href="
									router.getUrl('dependencies', {
										search: dependency,
										usage: name,
										active: dependency
									})
								"
								class="break-all text-link"
							>
								{{ dependency }}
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
	inputs: string[];
}

const props = defineProps<Props>();
const show = computed(router.computedQuery('dependencies', false));

const dependencies = computed(() => {
	return report
		.value!.dependencies.filter(dependency =>
			dependency.paths.some(path => props.inputs.some(input => input.includes(path)))
		)
		.map(dependency => dependency.name)
		.toSorted();
});
</script>
