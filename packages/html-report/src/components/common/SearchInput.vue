<template>
	<div class="relative flex w-full sm:w-80">
		<div class="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-3">
			<IconSearch
				:size="16"
				:class="active ? 'text-accent-ink' : 'text-ink-faint'"
			/>
		</div>

		<input
			v-model="model"
			:placeholder
			:class="[active ? 'border-accent bg-accent-soft text-accent-ink' : 'border-line-strong bg-surface text-ink']"
			type="text"
			class="h-9 w-full rounded-lg border ps-10 pe-3 text-sm placeholder:text-ink-faint"
		/>
	</div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import IconSearch from '@components/icon/Search.vue';

interface Props {
	placeholder?: string;
}

withDefaults(defineProps<Props>(), {
	placeholder: 'Filter items'
});

const model = defineModel<string>({
	default: ''
});

const active = computed(() => !!model.value);
</script>
