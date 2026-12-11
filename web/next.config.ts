import type { NextConfig } from "next";

const securityHeaders = [
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "X-Frame-Options",
    value: "SAMEORIGIN",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      {
        source: "/images/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "maxitaxi-five.vercel.app",
          },
        ],
        destination: "https://www.perthwheelchairtaxivan.com.au/:path*",
        permanent: true,
      },
      {
        source: "/services/local-everyday-transport",
        destination: "/services/tours-and-events-transport",
        permanent: true,
      },
      {
        source: "/guides/how-to-use-tuss-wheelchair-taxi-wa",
        destination: "/guides/how-to-use-ptss-wheelchair-taxi-wa",
        permanent: true,
      },
      // Permanent 308 redirects for explicit legacy breadcrumb/duplicate URLs
      {
        source: "/privacy-1",
        destination: "/privacy",
        permanent: true,
      },
      {
        source: "/terms-1",
        destination: "/terms",
        permanent: true,
      },
      {
        source: "/contact-1",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/faq-1",
        destination: "/faq",
        permanent: true,
      },
      {
        source: "/locations-1",
        destination: "/locations",
        permanent: true,
      },
      {
        source: "/guides-1",
        destination: "/guides",
        permanent: true,
      },
      {
        source: "/guides/maxi-taxi-vs-two-taxis-perth-2",
        destination: "/guides/maxi-taxi-vs-two-taxis-perth",
        permanent: true,
      },
      {
        source: "/guides/how-to-use-ptss-wheelchair-taxi-wa-2",
        destination: "/guides/how-to-use-ptss-wheelchair-taxi-wa",
        permanent: true,
      },
      {
        source: "/locations/applecross-2",
        destination: "/locations/applecross",
        permanent: true,
      },
      {
        source: "/about-1",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/services-1",
        destination: "/services",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
