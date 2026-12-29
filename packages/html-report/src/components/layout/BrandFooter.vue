<template>
	<footer class="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-xs text-ink-faint">
		<p>{{ brand.footer }}</p>

		<a
			:href="router.getUrl('licenses')"
			class="text-link"
			>{{ brand.licensesLabel }}</a
		>
	</footer>
</template>

<script setup lang="ts">
import { brand } from '@/brand.js';
import { router } from '@/router.js';
</script>
