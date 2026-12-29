import { SamparkLensWebpackPlugin, Config, type UserOptions } from 'sampark-lens';

export default class SamparkLensRspackPlugin extends SamparkLensWebpackPlugin {
	constructor(userOptions: UserOptions = {}) {
		super(userOptions);

		this.options = new Config(userOptions, {
			integration: 'rspack'
		});
	}
}
