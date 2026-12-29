import { SamparkLensVitePlugin, Config, type UserOptions } from 'sampark-lens';
import type { PluginOption } from 'vite';

export default function SamparkLensSvelteKitPlugin(userOptions: UserOptions = {}): PluginOption {
	const options = new Config(userOptions, {
		integration: 'sveltekit',
		filename: 'sampark-lens_[env]_[index]'
	});

	if (!options.enabled) {
		return { name: 'sampark-lens/sveltekit' };
	}

	return {
		...SamparkLensVitePlugin(options),
		name: 'sampark-lens/sveltekit',
		configResolved(config) {
			const env = config.build.ssr ? 'server' : 'client';
			const generateForServer = userOptions.server ?? false;

			if (env === 'server' && !generateForServer) {
				userOptions.enabled = false;
			}

			options.filename = options.filename.replace('[env]', env);
		}
	};
}
