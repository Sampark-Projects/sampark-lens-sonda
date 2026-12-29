<template>
	<p class="brand-footer">
		<span>{{ brand.footer }}</span>
		<a href="/licenses">{{ brand.licensesLabel }}</a>
	</p>
</template>

<script setup lang="ts">
import brand from '../../../../brand.config.json';
</script>

<style scoped>
.brand-footer {
	display: flex;
	flex-wrap: wrap;
	justify-content: space-between;
	gap: 4px 24px;
	margin-top: 48px;
	padding-top: 16px;
	border-top: 1px solid var(--vp-c-divider);
	font-size: 13px;
	color: var(--vp-c-text-2);
}

a {
	color: var(--vp-c-brand-1);
	font-weight: 500;
}

a:hover {
	text-decoration: underline;
}
</style>
