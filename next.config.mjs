/**
 * Next.js Static Export Configuration (`output: 'export'`)
 * Produces standalone .html files inside `out/` (/index.html, /capabilities.html,
 * /machinery.html, /industries.html, /contact.html, /404.html) for Hostinger & Vercel.
 */
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: false,
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_SITE_URL:
      process.env.NEXT_PUBLIC_SITE_URL || 'https://www.rahulindustries.in',
  },
};

export default nextConfig;
