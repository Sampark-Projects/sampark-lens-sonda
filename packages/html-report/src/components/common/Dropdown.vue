<template>
	<div
		v-if="options.length > 0"
		v-click-outside="() => (open = false)"
		class="relative"
	>
		<BaseButton
			:active="model.length > 0"
			:disabled
			@click="() => (open = !open)"
		>
			<slot name="icon" />

			<span>{{ title }}</span>
		</BaseButton>

		<transition
			enter-active-class="transition-opacity duration-150"
			enter-from-class="opacity-0"
			enter-to-class="opacity-100"
			leave-active-class="transition-opacity duration-150"
			leave-from-class="opacity-100"
			leave-to-class="opacity-0"
		>
			<div
				v-show="open"
				class="absolute z-10 mt-1.5 max-h-64 w-max max-w-[min(24rem,calc(100vw-2rem))] min-w-3xs overflow-y-auto rounded-xl border border-line bg-surface shadow-pop"
			>
				<ul class="flex flex-col gap-1 p-2 text-sm text-ink">
					<li
						v-for="option in props.options"
						:key="option.value"
						class="cursor-pointer"
					>
						<div class="flex items-center rounded-lg px-2 py-1.5 hover:bg-sunken">
							<input
								v-model="model"
								:value="option.value"
								:id="'checkbox-' + option.value"
								type="checkbox"
								class="size-4 shrink-0 accent-accent"
							/>
							<label
								:for="'checkbox-' + option.value"
								class="grow ps-2 select-none"
							>
								{{ option.label }}
								<span
									v-if="option.subLabel"
									class="text-ink-soft"
								>
									({{ option.subLabel }})
								</span>
							</label>
						</div>
					</li>
				</ul>
			</div>
		</transition>
	</div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import BaseButton from '@components/common/Button.vue';

export interface DropdownOption<T extends string = string> {
	label: string;
	subLabel?: string;
	value: T;
}

interface Props {
	title: string;
	disabled?: boolean;
	options: Array<DropdownOption>;
}

const model = defineModel<Array<string>>({
	default: () => []
});
const props = defineProps<Props>();

const open = ref(false);
</script>
