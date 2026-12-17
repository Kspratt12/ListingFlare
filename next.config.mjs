/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // Strip console.log from production bundles, keep errors and warnings
  compiler: {
    removeConsole: { exclude: ["error", "warn"] },
  },
  experimental: {
    // Ensure pages scroll to top on navigation
    scrollRestoration: true,
    optimizePackageImports: ["lucide-react", "framer-motion", "@headlessui/react"],
  },
  // Send the vercel.app deployment host to the canonical domain so link and
  // ranking signals are not split between two hostnames.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "listing-flare.vercel.app" }],
        destination: "https://www.listingflare.com/:path*",
        permanent: true,
      },
      // Near-miss article URLs that Google found and that returned 404. Each maps to the one live
      // article with the same topic. (The file names differ from the slugs; see src/lib/blog.ts.)
      {
        source: "/blog/best-lead-generation-tools-real-estate-agents",
        destination: "/blog/best-lead-generation-tools-for-real-estate-agents",
        permanent: true,
      },
      {
        source: "/blog/real-estate-leads-new-agents",
        destination: "/blog/real-estate-leads-for-new-agents",
        permanent: true,
      },
      {
        source: "/blog/how-to-create-single-property-website",
        destination: "/blog/how-to-create-a-single-property-website",
        permanent: true,
      },
      {
        source: "/blog/how-to-market-real-estate-listing",
        destination: "/blog/how-to-market-a-real-estate-listing",
        permanent: true,
      },
    ];
  },
  // Security + caching headers
  async headers() {
    // Security headers applied to all routes
    const securityHeaders = [
      { key: "X-DNS-Prefetch-Control", value: "on" },
      { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ];

    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      {
        source: "/listing/:path*",
        headers: [
          ...securityHeaders,
          { key: "Cache-Control", value: "no-store, no-cache, must-revalidate, proxy-revalidate" },
          { key: "CDN-Cache-Control", value: "no-store" },
          { key: "Vercel-CDN-Cache-Control", value: "no-store" },
        ],
      },
      {
        source: "/api/:path*",
        headers: [
          ...securityHeaders,
          { key: "Cache-Control", value: "no-store, no-cache, must-revalidate" },
        ],
      },
    ];
  },
  images: {
    // Allow external images from Supabase storage and Unsplash
    remotePatterns: [
      {
        protocol: "https",
        hostname: "pvnsirpfofxklqgxwdiz.supabase.co",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
    // High quality image optimization
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    formats: ["image/avif", "image/webp"],
    // Cache optimized images for 30 days
    minimumCacheTTL: 2592000,
  },
};

export default nextConfig;
