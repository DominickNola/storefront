/**
 * Resolves a Vite-emitted asset path against the script's own origin + prefix
 * (derived from import.meta.url) so images load identically behind path-prefixed
 * preview proxies, GitHub Pages subpaths, and custom root domains.
 */
export function resolveAssetUrl(viteUrl: string, moduleUrl: string = import.meta.url): string {
  if (/^(https?:|data:|blob:)/.test(viteUrl)) return viteUrl;

  const appRoot = moduleUrl
    .replace(/\/src\/[^?#]*([?#].*)?$/, "/")
    .replace(/\/assets\/[^/]*([?#].*)?$/, "/");

  const relativePath = viteUrl.replace(/^(\.\/|\/)+/, "");
  return new URL(relativePath, appRoot).href;
}
