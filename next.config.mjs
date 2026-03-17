/** @type {import('next').NextConfig} */
const nextConfig = {
  // Transpile the linked package
  transpilePackages: ['@rider-ui/react'],

  // Handle symlinks from npm link
  webpack: (config) => {
    config.resolve.symlinks = true;
    return config;
  },
};

export default nextConfig;
