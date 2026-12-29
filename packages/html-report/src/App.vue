<template>
	<div
		v-if="!report && router.path === 'licenses'"
		class="mx-auto w-full max-w-4xl p-4 sm:p-8"
	>
		<a
			:href="router.getUrl('')"
			class="text-link mb-6 inline-block"
			>Back</a
		>

		<component :is="currentPage" />
	</div>

	<UploadReport v-else-if="!report" />

	<div
		v-else
		class="flex h-dvh w-full overflow-hidden"
	>
		<Sidebar v-model="isMenuOpen" />

		<div class="flex min-w-0 grow flex-col">
			<TopBar @menu="() => (isMenuOpen = true)" />

			<div class="min-h-0 grow overflow-y-auto">
				<div class="flex min-h-full flex-col p-4 sm:px-8 sm:pt-7 sm:pb-5">
					<main class="flex grow flex-col">
						<transition
							mode="out-in"
							enter-active-class="transition-[opacity,translate] duration-250 ease-out"
							enter-from-class="translate-y-3 opacity-0"
							enter-to-class="opacity-100"
							leave-active-class="transition-opacity duration-100"
							leave-from-class="opacity-100"
							leave-to-class="opacity-0"
						>
							<component
								:is="currentPage"
								class="relative"
							/>
						</transition>
					</main>

					<BrandFooter class="mt-8 border-t border-line pt-4" />
				</div>
			</div>
		</div>

		<Tooltip />
	</div>
</template>

<script setup lang="ts">
import { computed, defineAsyncComponent, ref } from 'vue';
import { router } from '@/router.js';
import { report } from '@/report.js';
import BrandFooter from '@layout/BrandFooter.vue';
import Sidebar from '@layout/Sidebar.vue';
import Tooltip from '@layout/Tooltip.vue';
import TopBar from '@layout/TopBar.vue';
import UploadReport from '@layout/UploadReport.vue';

const isMenuOpen = ref(false);

const components = import.meta.glob('./pages/**/*.vue');

const pages: Record<string, any> = Object.fromEntries(
	Object.entries(components).map(([path, component]) => {
		const parts = path.replace('./pages/', '').replace('.vue', '').toLowerCase().split('/');

		if (parts.at(-1) === 'index') {
			parts.pop();
		}

		return [parts.join('/'), component];
	})
);

const currentPage = computed(() => defineAsyncComponent(pages[router.path]));
</script>
