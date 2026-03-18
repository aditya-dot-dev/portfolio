/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ["images.unsplash.com"], // Add any other domains if needed
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion", "three", "@react-three/fiber", "@react-three/drei"],
  },
};

export default nextConfig;
