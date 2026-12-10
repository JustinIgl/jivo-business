import type { NextConfig } from "next";

// Statischer Export: Die Seite kann später auf jedem einfachen Hosting liegen.
// Bewusst NICHT deployt (siehe README).
const nextConfig: NextConfig = {
  output: "export",
  poweredByHeader: false,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
