<template>
	<div class="flex max-w-6xl flex-col">
		<PageHeader>
			<template #title>Packages</template>
			<template #description
				>Third-party packages that your build came across, including those that tree-shaking removed.</template
			>
		</PageHeader>

		<div class="mb-4 flex flex-wrap gap-2">
			<SearchInput v-model="search" />

			<Dropdown
				v-model="usedIn"
				:options="availableUsedIn"
				title="Used in"
			>
				<template #icon>
					<IconFunnel :size="16" />
				</template>
			</Dropdown>
		</div>

		<DataTable
			v-model="active"
			v-model:sort="tableSort"
			:columns="COLUMNS"
			:data="paginatedData"
			id="name"
		>
			<template #row="{ item }">
				<td class="p-3 font-normal text-ink">{{ item.name }}</td>
			</template>

			<template #collapsible="{ item }">
				<p class="font-semibold">Paths</p>

				<ul class="mt-2 list-inside list-disc">
					<li
						v-for="path in item.paths"
						:key="path"
						class="ml-2 text-ink"
					>
						{{ path }}
					</li>
				</ul>

				<p class="mt-8 font-semibold">Used in</p>

				<ul
					v-if="item.usedIn.length"
					class="mt-2 list-inside list-disc"
				>
					<li
						v-for="path in item.usedIn"
						:key="path"
						class="ml-2 text-ink"
					>
						<a
							:href="router.getUrl('assets/details', { item: path })"
							class="break-all text-link"
						>
							{{ path }}
						</a>
					</li>
				</ul>

				<p
					v-else
					class="mt-2 text-ink-faint italic"
				>
					Tree-shaken
				</p>

				<p class="mt-8 font-semibold">Imported by</p>

				<ul class="mt-2 list-inside list-disc">
					<li
						v-for="path in item.importedBy"
						:key="path"
						class="ml-2 text-ink"
					>
						<a
							:href="router.getUrl('inputs/details', { item: path })"
							class="break-all text-link"
						>
							{{ formatPath(path) }}
						</a>
					</li>
				</ul>
			</template>
		</DataTable>

		<Pagination
			v-model="currentPage"
			:count="filteredData.length"
			:items-per-page="ITEMS_PER_PAGE"
		/>
	</div>
</template>

<script setup lang="ts">
import { ref, computed, watch, type Ref } from 'vue';
import PageHeader from '@layout/PageHeader.vue';
import fuzzysort from 'fuzzysort';
import { formatPath } from '@/format';
import { router } from '@/router.js';
import { report } from '@/report.js';
import { parseTableSort, formatTableSortColumn, formatTableSortOrder, sortTableData } from '@/data-table-sort.js';
import SearchInput from '@/components/common/SearchInput.vue';
import DataTable, { type Column, type TableSort } from '@components/common/DataTable.vue';
import Dropdown from '@components/common/Dropdown.vue';
import Pagination from '@components/common/Pagination.vue';
import IconFunnel from '@components/icon/Funnel.vue';
import type { ChunkResource } from 'sampark-lens';

const ITEMS_PER_PAGE = 12;

const USED_IN_OPTIONS = report
	.value!.resources.filter(resource => resource.kind === 'asset')
	.map(output => ({
		label: output.name,
		value: output.name
	}));

const COLUMNS: Array<Column<Item>> = [{ name: 'Name', key: 'name', align: 'left' }];

interface Item {
	name: string;
	paths: Array<string>;
	usedIn: Array<string>;
	importedBy: Array<string>;
}

const data: Ref<Array<Item>> = ref(
	report.value!.dependencies.map(dependency => {
		const importedBy = report
			.value!.connections // Get the edges where the target is the dependency, but the source itself is not.
			// This is to skip sources found in source maps, because in such cases both edges will include the dependency name.
			.filter(({ source, target }) => !source.includes(dependency.name) && target.includes(dependency.name))
			.map(({ source }) => source)
			.filter((value, index, self) => self.indexOf(value) === index)
			.toSorted();

		const usedIn = report
			.value!.resources // Get all chunks that include the dependency name.
			.filter(
				(resource): resource is ChunkResource => resource.name.includes(dependency.name) && resource.kind === 'chunk'
			)
			.map(resource => resource.parent!)
			.filter((value, index, self) => self.indexOf(value) === index)
			.toSorted();

		return {
			name: dependency.name,
			paths: dependency.paths,
			importedBy,
			usedIn
		};
	})
);

const availableUsedIn = computed(() =>
	USED_IN_OPTIONS.filter(option => data.value.some(dependency => dependency.usedIn.includes(option.value)))
);
const search = computed(router.computedQuery('search', ''));
const usedIn = computed(router.computedQuery('usage', [] as Array<string>));
const sortColumn = computed(router.computedQuery<string>('sortColumn', ''));
const sortOrder = computed(router.computedQuery<string>('sortOrder', ''));
const currentPage = computed(router.computedQuery('page', 1));
const active = computed(router.computedQuery('active', ''));
const tableSort = computed<TableSort | null>({
	get: () => parseTableSort<Item>(sortColumn.value, sortOrder.value, COLUMNS),
	set: value => {
		sortColumn.value = formatTableSortColumn(value);
		sortOrder.value = formatTableSortOrder(value);
	}
});

const filteredData = computed(() => {
	const filtered = data.value.filter(
		item => !usedIn.value.length || item.usedIn.some(path => usedIn.value.includes(path))
	);

	return fuzzysort
		.go(search.value, filtered, {
			key: 'name',
			all: true
		})
		.map(dependency => dependency.obj);
});

const sortedData = computed(() => sortTableData(filteredData.value, COLUMNS, tableSort.value));

const paginatedData = computed(() => {
	const start = (currentPage.value - 1) * ITEMS_PER_PAGE;
	const end = start + ITEMS_PER_PAGE;

	return sortedData.value.slice(start, end);
});

watch([search, usedIn, currentPage], () => {
	active.value = '';
});

watch([search, usedIn], () => {
	currentPage.value = 1;
});
</script>
