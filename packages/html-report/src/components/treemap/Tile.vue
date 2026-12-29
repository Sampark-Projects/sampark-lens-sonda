<template>
	<g>
		<a :xlink:href="url">
			<rect
				:data-hover="hoverData"
				:x="tile.x + gap"
				:y="tile.y + gap"
				:width="Math.max(tile.width - gap * 2, 0.5)"
				:height="Math.max(tile.height - gap * 2, 0.5)"
				:rx="radius"
				:style="{ '--percentage': percentage }"
				:class="isFolder(content) ? 'folder cursor-zoom-in' : 'file cursor-pointer'"
			/>
		</a>

		<foreignObject
			v-if="shouldDisplayText"
			:x="tile.x"
			:y="tile.y"
			:width="tile.width"
			:height="tile.height"
			class="pointer-events-none"
		>
			<div
				xmlns="http://www.w3.org/1999/xhtml"
				:class="isFolder(content) ? 'items-start justify-between py-1.5' : 'flex-col items-start py-2'"
				class="@container flex size-full flex-nowrap gap-x-2 px-2.5 text-xs"
			>
				<!-- https://stackoverflow.com/a/42551367/4617687 -->
				<p
					dir="rtl"
					class="max-w-full shrink truncate text-left font-semibold text-ink"
				>
					&lrm;{{ content.name }}
				</p>
				<p
					v-if="shouldDisplaySize"
					class="hidden shrink-0 text-ink-soft tabular-nums @min-[7rem]:block"
				>
					{{ formattedSize }}
				</p>
			</div>
		</foreignObject>

		<Level
			v-if="children.length"
			:content="children"
			:totalBytes
			:compressionType
			:width
			:height
			:xStart="tile.x + padding"
			:yStart="tile.y + paddingTop"
		/>
	</g>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import Level from './Level.vue';
import { getChunks } from '@/report';
import { router } from '@/router';
import { formatSize } from '@/format';
import { isFolder, type Content } from '@/FileSystemTrie';
import type { TileData } from '@/treemap';

const tresholdInPixels = 20;
const padding = 5;
const paddingTop = 27;

interface Props {
	tile: TileData;
	content: Content;
	totalBytes: number;
	compressionType: 'uncompressed' | 'gzip' | 'brotli';
}

const props = defineProps<Props>();

const url = computed(() => {
	const path = props.content.path;

	if (isFolder(props.content)) {
		// Tile is a folder
		return router.getUrl('treemap', {
			item: router.query.item,
			compression: props.compressionType,
			chunk: path
		});
	}

	if (props.content.kind === 'chunk') {
		// Tile is a chunk
		return router.getUrl('inputs/details', {
			item: path,
			usage: 'true',
			usedIn: router.query.item
		});
	}

	if (!getChunks(path).length) {
		// Tile is an asset, but without chunks
		return router.getUrl('assets/details', { item: path });
	}

	// Tile is an asset
	return router.getUrl('treemap', {
		item: path,
		compression: props.compressionType
	});
});
const width = computed(() => props.tile.width - padding * 2);
const height = computed(() => props.tile.height - padding - paddingTop);
const formattedSize = computed(() => formatSize(props.content[props.compressionType]));
const percentageOfTotal = computed(() =>
	Math.min((props.content[props.compressionType] / props.totalBytes) * 100, 100)
);
const hoverData = computed(
	() => `${props.content.name} — ${formattedSize.value} (${percentageOfTotal.value.toFixed(2)}%)`
);
const percentage = computed(() => Math.round(percentageOfTotal.value) + '%');
const shouldDisplayText = computed(() => props.tile.width >= paddingTop * 1.75 && props.tile.height >= paddingTop);

const shouldDisplaySize = computed(() => isFolder(props.content) || props.tile.height >= 44);
const gap = computed(() => (Math.min(props.tile.width, props.tile.height) > 8 ? 1.5 : 0.25));
const radius = computed(() => Math.min(6, props.tile.width / 5, props.tile.height / 5));

const children = computed<Array<Content>>(() => {
	if (!isFolder(props.content) || height.value <= tresholdInPixels || width.value <= tresholdInPixels) {
		return [];
	}

	return props.content.items;
});
</script>

<style scoped>
.file {
	fill: color-mix(in oklab, var(--color-tile-warm) var(--percentage), var(--color-tile-cool));
}

.folder {
	fill: var(--color-surface);
	stroke: var(--color-tile-edge);
}

rect {
	transition: fill 120ms ease;
}

.file:hover {
	fill: var(--color-accent-soft);
	stroke: var(--color-accent);
	stroke-width: 2;
}

.folder:hover {
	fill: var(--color-accent-soft);
	stroke: var(--color-accent);
}
</style>
