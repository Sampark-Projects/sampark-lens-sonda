<template>
	<svg
		:width="size"
		:height="size"
		viewBox="0 0 64 64"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
		aria-hidden="true"
	>
		<path
			d="M44 44 57 57"
			class="stroke-accent"
			stroke-width="8"
			stroke-linecap="round"
		/>
		<circle
			cx="28"
			cy="28"
			r="24"
			:class="inverted ? 'fill-on-brand' : 'fill-brand'"
		/>
		<rect
			x="15"
			y="16"
			width="11"
			height="24"
			rx="2.5"
			:class="inverted ? 'fill-brand' : 'fill-on-brand'"
		/>
		<rect
			x="29"
			y="16"
			width="12"
			height="13"
			rx="2.5"
			class="fill-accent"
		/>
		<rect
			x="29"
			y="32"
			width="12"
			height="8"
			rx="2.5"
			:class="inverted ? 'fill-brand' : 'fill-on-brand'"
		/>
	</svg>
</template>

<script setup lang="ts">
interface Props {
	size?: number;
	inverted?: boolean;
}

withDefaults(defineProps<Props>(), {
	size: 32,
	inverted: false
});
</script>
