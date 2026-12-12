import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        // Booking page for a 30 min call (Google Calendar appointment schedule)
        source: "/coffee",
        destination: "https://calendar.app.google/9fLB3EopqGwEBt3u6",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
