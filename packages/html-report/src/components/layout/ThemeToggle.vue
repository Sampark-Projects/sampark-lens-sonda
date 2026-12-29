<template>
	<div
		role="radiogroup"
		aria-label="Color theme"
		class="flex shrink-0 rounded-full border border-line bg-sunken p-0.5"
	>
		<button
			v-for="option in OPTIONS"
			:key="option.value"
			type="button"
			role="radio"
			:aria-checked="themeChoice === option.value"
			:aria-label="option.label"
			:title="option.label"
			:class="themeChoice === option.value ? 'bg-surface text-brand-ink shadow-card' : 'text-ink-faint hover:text-ink'"
			class="flex size-7 cursor-pointer items-center justify-center rounded-full transition-colors duration-150"
			@click="setTheme(option.value)"
		>
			<component
				:is="option.icon"
				:size="15"
			/>
		</button>
	</div>
</template>

<script setup lang="ts">
import { setTheme, themeChoice, type ThemeChoice } from '@/theme.js';
import IconMonitor from '@icon/Monitor.vue';
import IconMoon from '@icon/Moon.vue';
import IconSun from '@icon/Sun.vue';
import type { Component } from 'vue';

const OPTIONS: Array<{ value: ThemeChoice; label: string; icon: Component }> = [
	{ value: 'auto', label: 'Match system', icon: IconMonitor },
	{ value: 'light', label: 'Light', icon: IconSun },
	{ value: 'dark', label: 'Dark', icon: IconMoon }
];
</script>
