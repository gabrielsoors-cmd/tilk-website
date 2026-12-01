/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: the site is plain files (no server), so it can be hosted
  // anywhere (Cloudflare, statichost, GitHub Pages...) without server code.
  output: 'export',
  images: {
    // No image server in a static export. Images are pre-optimized (WebP)
    // in /public/images instead.
    unoptimized: true,
  },
}

module.exports = nextConfig
