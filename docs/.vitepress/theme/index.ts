import { h } from 'vue';
import type { Theme } from 'vitepress';
import DefaultTheme from 'vitepress/theme';
import BrandFooter from './components/BrandFooter.vue';
import CustomImage from './components/CustomImage.vue';
import './style.css';

export default {
	extends: DefaultTheme,
	Layout: () => h(DefaultTheme.Layout, null, { 'doc-after': () => h(BrandFooter) }),
	enhanceApp({ app }) {
		app.component('CustomImage', CustomImage);
	}
} satisfies Theme;
