/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        destination: "https://vness-store.vercel.app/:path*",
        permanent: true
      }
    ];
  }
};

module.exports = nextConfig;
