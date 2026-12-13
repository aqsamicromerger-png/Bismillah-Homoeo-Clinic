import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  /**
   * Earlier versions of the navigation linked to these addresses.
   * Send any visitor or bookmark to the page that now holds that content.
   */
  async redirects() {
    return [
      {
        source: "/about-homeopathy",
        destination: "/services#understanding-homeopathy",
        permanent: false,
      },
      { source: "/online-consultation", destination: "/services", permanent: false },
      { source: "/health-concerns", destination: "/services", permanent: false },
      { source: "/health-concerns/:slug*", destination: "/services", permanent: false },
      { source: "/book-appointment", destination: "/contact#book", permanent: false },
      { source: "/book", destination: "/contact#book", permanent: false },
      { source: "/faq", destination: "/#faq", permanent: false },
      { source: "/privacy-policy", destination: "/contact#privacy", permanent: false },
      { source: "/terms", destination: "/services#disclaimer", permanent: false },
      { source: "/about-us", destination: "/about", permanent: false },
      { source: "/contact-us", destination: "/contact", permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};

export default nextConfig;
