import { styleText } from 'util';
import { SamparkLensWebpackPlugin, Config, type UserOptions } from 'sampark-lens';
import type { NextConfig } from 'next';

let turbopackWarningShown = false;

export default function SamparkLensNextPlugin(userOptions: UserOptions = {}) {
	return function SamparkLens(nextConfig: NextConfig = {}): NextConfig {
		const options = new Config(userOptions, {
			integration: 'next',
			filename: 'sampark-lens_[env]_[index]'
		});

		if (!options.enabled) {
			return nextConfig;
		}

		warnIfTurbopackIsUsed();

		return Object.assign({}, nextConfig, {
			webpack(config, { nextRuntime, isServer }) {
				const env = nextRuntime || 'client';

				// Do not generate report for...
				if (
					// ... the `edge` build because none of its files have source maps
					env === 'edge' ||
					// ... the server build unless explicitly enabled
					(isServer && !options.server)
				) {
					return config;
				}

				// Because this configuration is shared between multiple builds, we need to clone it
				const samparkLensOptions = options.clone();

				// Replace the "[env]" token with the current build type
				samparkLensOptions.filename = samparkLensOptions.filename!.replace('[env]', env);

				// Add the Sampark Lens plugin to the Webpack configuration
				config.plugins.push(new SamparkLensWebpackPlugin(samparkLensOptions));

				return config;
			}
		} satisfies NextConfig);
	};
}

function warnIfTurbopackIsUsed(): void {
	const args = process.argv.slice(2);

	if (turbopackWarningShown || !args.includes('build') || args.includes('--webpack')) {
		return;
	}

	turbopackWarningShown = true;

	console.warn(
		styleText(
			'red',
			'Sampark Lens does not support Next.js builds with Turbopack yet. Run `next build --webpack` to generate Sampark Lens reports.'
		)
	);
}
