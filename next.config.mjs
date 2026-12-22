/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: `npm run build` writes a plain HTML/CSS/JS site to the `out/` folder,
  // ready to upload to any hosting (cPanel, Hostinger, Netlify, S3, etc.).
  output: "export",

  // Each page is emitted as folder/index.html (e.g. out/about/index.html),
  // so URLs like /about/ work on plain Apache/Nginx hosting without rewrites.
  trailingSlash: true,

  // The default image optimizer needs a Node server, which a static export doesn't have.
  // Images are served as-is from /public/assets.
  images: {
    unoptimized: true,
  },

  experimental: {
    agentFeedback: true,
  },

  // Cache Components and Partial Prefetching are not supported with `output: "export"`,
  // so they are turned off here.
  cacheComponents: false,
  partialPrefetching: false,

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
