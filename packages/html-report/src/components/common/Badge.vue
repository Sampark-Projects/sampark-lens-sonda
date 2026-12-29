<template>
	<span
		:class="[variantClasses[variant]]"
		class="inline-flex items-center gap-1.5 rounded px-2 py-0.5 text-xs font-medium before:size-1.5 before:bg-current"
	>
		<slot />
	</span>
</template>

<script setup lang="ts">
type Variants = 'primary' | 'dark' | 'red' | 'green' | 'yellow';

interface Props {
	variant?: Variants;
}

withDefaults(defineProps<Props>(), {
	variant: 'primary'
});

const variantClasses = {
	primary: 'bg-brand-soft text-brand-ink',
	dark: 'bg-sunken text-ink-soft',
	red: 'bg-danger-soft text-danger',
	green: 'bg-success-soft text-success',
	yellow: 'bg-accent-soft text-accent-ink'
};
</script>
