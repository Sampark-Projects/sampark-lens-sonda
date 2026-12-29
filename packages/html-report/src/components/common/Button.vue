<template>
	<component
		:is="elementType"
		:disabled
		:class="[
			'flex h-9 cursor-pointer items-center justify-between gap-2 rounded-lg border px-3 text-sm font-medium whitespace-nowrap transition-[color,background-color,border-color,scale] duration-150 active:scale-95',
			'disabled:cursor-not-allowed disabled:opacity-50',
			active
				? 'border-accent bg-accent-soft text-accent-ink'
				: 'border-line-strong bg-surface text-ink-soft hover:border-brand-ink hover:text-brand-ink'
		]"
	>
		<slot />
	</component>
</template>

<script setup lang="ts">
import { computed } from 'vue';

interface Props {
	link?: boolean;
	active?: boolean;
	disabled?: boolean;
}

const props = defineProps<Props>();

const elementType = computed(() => (props.link ? 'a' : 'button'));
</script>
