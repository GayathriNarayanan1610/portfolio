/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Fonts load via <link> in app/layout.tsx at runtime, so we skip
  // Next's build-time font inlining (avoids a network call during build).
  optimizeFonts: false,
};

export default nextConfig;
