// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// The GitHub Pages workflow (.github/workflows/deploy.yml) builds with GITHUB_PAGES=true. Pages are
// written as about.html (not about/index.html) so GitHub serves /about without a trailing-slash redirect.
const githubPages = process.env["GITHUB_PAGES"] === "true";
// Sub-folder the GitHub site lives in: "/" for owner.github.io, "/repo-name/" for a project page.
// The workflow works this out from the repository name.
const basePath = (githubPages && process.env["BASE_PATH"]) || "/";

// Keep in sync with sitePages in src/lib/seo.ts.
const pages = [
  "/",
  "/about",
  "/academics",
  "/student-life",
  "/chaplaincy",
  "/admissions",
  "/alumni",
  "/gallery",
  "/contact",
  "/news",
  // Staff-only pages: built so the GitHub site can open them, but kept out of the sitemap.
  "/admin",
  "/reset-password",
];

export default defineConfig({
  vite: { base: basePath },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    // GitHub Pages only serves files, so that build pre-renders every page to static HTML.
    // Lovable's own publish keeps normal server rendering.
    ...(githubPages
      ? {
          prerender: { enabled: true, crawlLinks: false, autoSubfolderIndex: false },
          pages: pages.map((path) => ({ path })),
        }
      : {}),
  },
});
