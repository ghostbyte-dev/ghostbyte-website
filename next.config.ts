import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { withPlausibleProxy } from "next-plausible";

const nextConfig: NextConfig = {
  output: "standalone",
  // Keep `next dev` from generating AGENTS.md
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};

const withNextIntl = createNextIntlPlugin();
const withPlausible = withPlausibleProxy({
  src: "https://plausible.ghostbyte.dev/js/pa-iVG97a4mBbN40CFPoVSZY.js",
});
export default withPlausible(withNextIntl(nextConfig));
