import SamparkLens from 'sampark-lens/next';
import type { NextConfig } from 'next';

const withSamparkLensAnalyzer = SamparkLens({
	format: 'html',
	server: true,
	open: true
});

const nextConfig: NextConfig = {
	productionBrowserSourceMaps: true,
	experimental: {
		serverSourceMaps: true
	}
};

export default withSamparkLensAnalyzer(nextConfig);
