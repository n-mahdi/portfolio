/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  // Dev server and production build must not share a folder, or a build
  // wipes the files a running `npm run dev` depends on.
  distDir: process.env.NODE_ENV === 'production' ? 'dist' : '.next',
  images: {
    unoptimized: true,
  },
}

module.exports = nextConfig
