<template>
	<header class="mb-6 max-w-4xl">
		<h1 class="text-2xl font-semibold tracking-tight text-balance break-words text-ink sm:text-[1.75rem]">
			<slot name="title" />
		</h1>

		<p class="mt-1.5 text-ink-soft">
			<slot name="description" />
		</p>
	</header>
</template>
