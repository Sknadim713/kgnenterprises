const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
export default {
  output: "export",          // static HTML for GitHub Pages
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
};
