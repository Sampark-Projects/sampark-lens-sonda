<template>
	<section class="rounded-xl border border-line bg-surface shadow-card">
		<button
			type="button"
			:aria-expanded="!!model"
			class="flex w-full cursor-pointer items-center gap-4 rounded-xl px-5 py-4 text-left"
			@click="() => (model = !model)"
		>
			<span class="min-w-0 grow">
				<span class="block text-base font-semibold text-ink">
					<slot name="title" />
				</span>

				<span
					v-if="$slots.description"
					class="block text-ink-soft"
				>
					<slot name="description" />
				</span>
			</span>

			<IconChevronLeft
				:size="18"
				:class="[model ? 'rotate-90' : 'rotate-270']"
				class="shrink-0 text-ink-faint transition-[rotate] duration-150"
			/>
		</button>

		<div
			v-if="model"
			class="reveal px-5 pb-5"
		>
			<slot />
		</div>
	</section>
</template>

<script setup lang="ts">
import IconChevronLeft from '@components/icon/ChevronLeft.vue';

const model = defineModel<boolean>();
</script>

<style scoped>
.reveal {
	animation: reveal 200ms ease-out;
}

@keyframes reveal {
	from {
		opacity: 0;
		translate: 0 -6px;
	}
}
</style>
