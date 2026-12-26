import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Čist frontend: `next build` pravi HTML fajlove u `out/`, bez Node servera.
  output: 'export',
  trailingSlash: false,
  images: { unoptimized: true },
  experimental: {
    // CSS ide u <style> u HTML-u, pa ga pregledač ne čeka kao poseban zahtev.
    inlineCss: true,
    // Dva root layouta (en, sr) nemaju zajednički not-found.
    globalNotFound: true,
  },
}

export default nextConfig
