import type { NextConfig } from "next";

/**
 * WIX_EXPORT=1 produces a fully static site in ./out for Wix static hosting.
 *
 *   - output: "export"      Wix runs no Node for this site, so every route is
 *                           pre-rendered to HTML at build time.
 *   - images.unoptimized    there is no /_next/image optimizer to call.
 *   - trailingSlash: false  Wix serves files, not directories, so pages are
 *                           emitted flat as corporate.html, packages.html, ...
 *   - next/link alias       links are rewritten to those .html files and
 *                           navigation becomes a plain page load. See
 *                           wix/StaticLink.tsx for why.
 *
 * Normal `next dev` / `next build` are completely unaffected.
 */
const isWixExport = process.env.WIX_EXPORT === "1";

const nextConfig: NextConfig = isWixExport
  ? {
      output: "export",
      trailingSlash: false,
      images: { unoptimized: true },
      turbopack: {
        resolveAlias: {
          // next/link is internally re-aliased by Next to these two modules
          // (client layer and react-server layer), so aliasing the bare
          // "next/link" specifier alone has no effect.
          "next/link": "./wix/StaticLink.tsx",
          "next/dist/client/app-dir/link": "./wix/StaticLink.tsx",
          "next/dist/client/app-dir/link.react-server": "./wix/StaticLink.tsx",
        },
      },
    }
  : {};

export default nextConfig;
