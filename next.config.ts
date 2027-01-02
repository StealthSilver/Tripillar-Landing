import type { NextConfig } from "next";

/** Addresses from the previous tripillar.org site, so old links and search results keep working. */
const moved = {
  "/training": "/#training",
  "/training/institutional-training-programs": "/training/colleges",
  "/training/corporate-training-programs": "/training/companies",
  "/training/skill-development-program": "/training/professionals",
  "/training/employment-readiness-training": "/training/job-seekers",
  "/other-services": "/#software",
  "/other-services/software-development": "/software/custom-software",
  "/other-services/application-development": "/software/applications",
  "/other-services/web-site-development": "/software/websites",
  "/gallery": "/partners/college",
};

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: { minimumCacheTTL: 60 * 60 * 24 * 31 },
  // Pictures in public are kept for a week and refreshed in the background, so later pages and visits don't fetch them again.
  async headers() {
    const headers = [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=2592000" }];
    return ["/3d/:path*", "/logos/:path*"].map((source) => ({ source, headers }));
  },
  async redirects() {
    return [
      ...Object.entries(moved).map(([source, destination]) => ({ source, destination, permanent: true })),
      { source: "/lms", destination: "https://learnboard.in/login", permanent: false },
    ];
  },
};

export default nextConfig;
