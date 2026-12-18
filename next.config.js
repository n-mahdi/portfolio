const { PHASE_PRODUCTION_BUILD } = require('next/constants')

// Dev server and production build must never share a folder, or a build
// wipes the files a running `npm run dev` depends on. NEXT_DEV_DIR lets a
// second dev server use its own folder.
module.exports = (phase) => ({
  output: 'export',
  distDir: phase === PHASE_PRODUCTION_BUILD ? 'dist' : process.env.NEXT_DEV_DIR || '.next',
  images: {
    unoptimized: true,
  },
})
