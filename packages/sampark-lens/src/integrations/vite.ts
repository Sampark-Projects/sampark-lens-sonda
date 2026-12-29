import { SamparkLensRollupPlugin } from './rollup.js';
import { Config, type UserOptions } from '../config.js';
import type { PluginOption } from 'vite';

export function SamparkLensVitePlugin(userOptions: UserOptions = {}): PluginOption {
	const options = new Config(userOptions, {
		integration: 'vite'
	});

	if (!options.enabled) {
		return { name: 'sampark-lens/vite' };
	}

	return {
		...SamparkLensRollupPlugin(options),
		name: 'sampark-lens/vite',
		enforce: 'pre',
		apply: 'build'
	};
}
