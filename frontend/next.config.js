/** @type {import('next').NextConfig} */
const nextConfig = {
  // Strict mode surfaces double-render bugs in dev
  reactStrictMode: true,

  // Allow Next.js Image optimisation from any origin if needed later
  images: {
    domains: [],
  },
};

module.exports = nextConfig;
