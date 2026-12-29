import { computed, ref, watchEffect } from 'vue';

export type ThemeChoice = 'auto' | 'light' | 'dark';

const STORAGE_KEY = 'sampark-lens-theme';
const CHOICES: Array<ThemeChoice> = ['auto', 'light', 'dark'];

const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
const isSystemDark = ref(systemDark.matches);

systemDark.addEventListener('change', event => (isSystemDark.value = event.matches));

export const themeChoice = ref<ThemeChoice>(readChoice());
export const isDark = computed(() =>
	themeChoice.value === 'auto' ? isSystemDark.value : themeChoice.value === 'dark'
);

watchEffect(() => {
	document.documentElement.dataset.theme = isDark.value ? 'dark' : 'light';
});

export function setTheme(choice: ThemeChoice): void {
	themeChoice.value = choice;

	try {
		localStorage.setItem(STORAGE_KEY, choice);
	} catch {
		// Storage is unavailable, e.g. when the report is opened from disk in a locked-down browser.
	}
}

function readChoice(): ThemeChoice {
	try {
		const stored = localStorage.getItem(STORAGE_KEY) as ThemeChoice;

		return CHOICES.includes(stored) ? stored : 'auto';
	} catch {
		return 'auto';
	}
}
