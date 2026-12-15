import type { NextConfig } from "next";

const IS_DOCKER_BUILD = process.env.IS_DOCKER_BUILD;

const nextConfig: NextConfig = {
	sassOptions: {
		implementation: "sass-embedded",
	},
	output: IS_DOCKER_BUILD ? "standalone" : undefined,
};

export default nextConfig;
