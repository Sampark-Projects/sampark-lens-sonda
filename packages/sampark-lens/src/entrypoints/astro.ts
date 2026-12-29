import { SamparkLensVitePlugin, Config, type UserOptions } from 'sampark-lens';
import type { AstroIntegration } from 'astro';

export default function SamparkLensAstroPlugin(userOptions: UserOptions = {}): AstroIntegration {
	const options = new Config(userOptions, {
		integration: 'astro',
		filename: 'sampark-lens_[env]_[index]'
	});
	let buildOutput: 'static' | 'server';

	if (!options.enabled) {
		return { name: 'sampark-lens/astro', hooks: {} };
	}

	return {
		name: 'sampark-lens/astro',
		hooks: {
			'astro:config:done'({ buildOutput: output }) {
				buildOutput = output;
			},

			'astro:build:setup'({ updateConfig }) {
				updateConfig({
					plugins: [
						{
							name: 'sampark-lens/astro',
							applyToEnvironment(environment) {
								const isClient = environment.name === 'client';
								const isServer = environment.name === 'ssr' && buildOutput === 'server' && options.server;

								if (!isClient && !isServer) {
									return false;
								}

								// Because this configuration is shared between multiple builds, we need to clone it
								const samparkLensOptions = options.clone();

								// Replace the "[env]" token with the current build type
								samparkLensOptions.filename = samparkLensOptions.filename.replace(
									'[env]',
									isClient ? 'client' : 'server'
								);

								return {
									...SamparkLensVitePlugin(samparkLensOptions),
									name: 'sampark-lens/astro'
								};
							}
						}
					]
				});
			}
		}
	};
}
