/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  onDemandEntries: {
    maxInactiveAge: 25 * 1000,
    pagesBufferLength: 2,
  },
    const icons = ["favicon.ico", "favicon-48x48.png", "icon-192.png", "apple-touch-icon.png"];
    return {
      beforeFiles: icons.map((name) => ({
        source: `/${name}`,
        has: [{ type: "header", key: "user-agent", value: ".*[Gg]oogle.*" }],
        destination: `/default-icons/${name}`,
      })),
    };
  },
};

export default nextConfig;
