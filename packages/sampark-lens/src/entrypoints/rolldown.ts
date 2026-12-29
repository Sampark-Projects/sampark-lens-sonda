import { SamparkLensRollupPlugin, Config, type UserOptions } from 'sampark-lens';
import type { Plugin } from 'rolldown';

export default function RolldownPlugin(userOptions: UserOptions = {}): Plugin {
	const options = new Config(userOptions, {
		integration: 'rolldown'
	});

	if (!options.enabled) {
		return { name: 'sampark-lens/rolldown' };
	}

	return {
		...(SamparkLensRollupPlugin(options) as any),
		name: 'sampark-lens/rolldown'
	};
}
