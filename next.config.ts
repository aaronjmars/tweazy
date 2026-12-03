import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // @coinbase/cdp-sdk lazily imports its optional @x402/* peers. Bundling it
  // makes Turbopack try to resolve them; loading it from node_modules at
  // runtime does not.
  serverExternalPackages: ["@coinbase/cdp-sdk"],
};

export default nextConfig;
