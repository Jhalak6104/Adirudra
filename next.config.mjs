/** @type {import('next').NextConfig} */
const nextConfig = {
  // Product images are plain files under /public/assets, so Next's image
  // optimiser is not needed and would only add a server dependency.
  images: { unoptimized: true },
  poweredByHeader: false,

  // The listing used to live at /shop. Anything already linking or indexed
  // there is sent on permanently rather than hitting a 404.
  async redirects() {
    return [{ source: '/shop', destination: '/catalogue', permanent: true }];
  }
};

export default nextConfig;
