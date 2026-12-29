/** @type {import('next').NextConfig} */
const nextConfig = {
  // Product images are plain files under /public/assets, so Next's image
  // optimiser is not needed and would only add a server dependency.
  images: { unoptimized: true },
  poweredByHeader: false
};

export default nextConfig;
