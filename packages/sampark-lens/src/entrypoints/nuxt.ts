import { SamparkLensVitePlugin, Config, type UserOptions } from 'sampark-lens';
import type { NuxtModule, Nuxt } from '@nuxt/schema';

export default function SamparkLensNuxtPlugin(userOptions: UserOptions = {}): NuxtModule {
	return function SamparkLensNuxtPlugin(_, nuxt: Nuxt): void {
		const options = new Config(userOptions, {
			integration: 'nuxt',
			filename: 'sampark-lens_[env]_[index]'
		});

		if (!options.enabled) {
			return;
		}

		nuxt.hook('vite:extendConfig', (config, { isClient, isServer }) => {
			const env = isClient ? 'client' : 'nitro';

			// Do not generate report for the server build unless explicitly enabled
			if (isServer && !options.server) {
				return;
			}

			// Because this configuration is shared between multiple builds, we need to clone it
			const samparkLensOptions = options.clone();

			// Replace the "[env]" token with the current build type
			samparkLensOptions.filename = samparkLensOptions.filename.replace('[env]', env);

			// Add the Sampark Lens plugin to the Vite configuration
			config.plugins ??= [];
			config.plugins.push({
				...SamparkLensVitePlugin(samparkLensOptions),
				name: 'sampark-lens/nuxt'
			});
		});
	};
}
