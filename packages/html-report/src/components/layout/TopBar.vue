<template>
	<header class="flex h-14 shrink-0 items-center gap-3 border-b border-line bg-surface px-3 sm:px-6">
		<button
			type="button"
			aria-label="Open menu"
			class="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-md text-ink-soft hover:bg-sunken lg:hidden"
			@click="emit('menu')"
		>
			<IconMenu :size="20" />
		</button>

		<Breadcrumbs class="min-w-0 grow" />

		<ThemeToggle />
	</header>
</template>

<script setup lang="ts">
import Breadcrumbs from '@layout/Breadcrumbs.vue';
import ThemeToggle from '@layout/ThemeToggle.vue';
import IconMenu from '@icon/Menu.vue';

const emit = defineEmits<{ menu: [] }>();
</script>
