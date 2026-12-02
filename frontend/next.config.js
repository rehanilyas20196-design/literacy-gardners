/** @type {import('next').NextConfig} */
const nextConfig = {
  // 1. Essential for Docker: Creates a tiny, self-contained build folder
  output: 'standalone',

  // 2. Security: Hides the "X-Powered-By: Next.js" header from hackers
  poweredByHeader: false,

  // 3. Performance: Compresses responses (gzip) for faster page loads
  compress: true,

  // 4. Bug Catcher: Helps spot potential bugs during development
  reactStrictMode: true,

  // 5. External Images: Allows Next.js <Image /> to load pictures from outside sites
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**', // Allows all HTTPS images (replace '**' with your specific domain in production for better security)
      },
    ],
  },

  // 6. Backend Connection (Optional): Uncomment if you want to route /api calls to a separate backend container
  /*
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://backend:8000/api/:path*', // 'backend' matches your Docker Compose service name
      },
    ];
  },
  */
};

export default nextConfig;
