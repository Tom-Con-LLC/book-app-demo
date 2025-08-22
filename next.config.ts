import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: [
		"dotenv",
		"knex",
		"pg"
	]
};

export default nextConfig;
