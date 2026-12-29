<template>
	<div
		:class="classes"
		class="mb-8 rounded-lg border p-4 text-sm shadow-card"
		role="alert"
	>
		<div
			v-if="$slots.header"
			class="font-semibold"
		>
			<slot name="header" />
		</div>

		<div
			v-if="$slots.body"
			class="mt-1.5 text-ink-soft"
		>
			<slot name="body" />
		</div>
	</div>
</template>

<script lang="ts" setup>
import { computed } from 'vue';

interface Props {
	variant?: 'neutral' | 'error' | 'warning' | 'info';
}

const styles: Record<NonNullable<Props['variant']>, string> = {
	neutral: 'bg-surface border-line text-ink',
	error: 'bg-danger-soft border-danger/30 text-danger',
	warning: 'bg-warning-soft border-warning/30 text-warning',
	info: 'bg-brand-soft border-brand-ink/30 text-brand-ink'
};

const props = withDefaults(defineProps<Props>(), {
	variant: 'info'
});

const classes = computed(() => styles[props.variant]);
</script>
