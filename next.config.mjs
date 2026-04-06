/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',  // Add this line to create 'out' folder
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
