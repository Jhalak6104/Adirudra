import { readFileSync } from 'node:fs';

// The hashed motion.js path, written by scripts/version-motion.mjs (prebuild).
const motionAsset = JSON.parse(
  readFileSync(new URL('./lib/motion-asset.json', import.meta.url), 'utf8')
);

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
  },

  async headers() {
    return [
      {
        // Safe to cache forever: the filename changes whenever the file does.
        // Hostinger may serve /public itself and override this; the hash in the
        // filename is what actually guarantees freshness.
        source: motionAsset.src,
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }]
      },
      {
        // Older HTML still in a CDN or browser cache asks for the unversioned
        // path. Nothing is published there any more, so it 404s and the intro
        // simply never starts, leaving the page visible. Keep any such response
        // uncacheable so clients stop asking once their HTML refreshes.
        source: '/js/motion.js',
        headers: [{ key: 'Cache-Control', value: 'no-store' }]
      }
    ];
  }
};

export default nextConfig;
