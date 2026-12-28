import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  async redirects() {
    return [
      // The office gallery page was removed; send old links to the home page.
      { source: "/blogs", destination: "/", permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: "/J-Gate-Brochure.pdf",
        headers: [
          {
            key: "Content-Disposition",
            value: 'attachment; filename="J-Gate-Brochure.pdf"',
          },
          {
            key: "Content-Type",
            value: "application/pdf",
          },
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
