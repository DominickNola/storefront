export type Route =
  | { name: "home" }
  | { name: "product"; slug: string }
  | { name: "terms" }
  | { name: "privacy" }
  | { name: "refunds" }
  | { name: "not-found"; path: string };

const KNOWN_APP_PATH = /^(\/|\/apps\/[a-z0-9-]+|\/terms|\/privacy|\/refunds)\/?$/;

/**
 * Returns true when the app is loaded behind a path-prefixed preview proxy
 * (where window.location.pathname holds a proxy token rather than "/").
 */
export function isProxiedPathname(pathname: string): boolean {
  return !KNOWN_APP_PATH.test(pathname);
}

export function parseRoute(pathname: string, hash = ""): Route {
  // If running under a preview proxy path, read navigation state from location.hash
  const source =
    isProxiedPathname(pathname)
      ? hash.replace(/^#/, "") || "/"
      : pathname;

  const clean = source.replace(/\/+$/, "") || "/";
  if (clean === "/") return { name: "home" };
  if (clean === "/terms") return { name: "terms" };
  if (clean === "/privacy") return { name: "privacy" };
  if (clean === "/refunds") return { name: "refunds" };
  const match = /^\/apps\/([a-z0-9-]+)$/.exec(clean);
  if (match) return { name: "product", slug: match[1] };
  return { name: "not-found", path: clean };
}

export function navigate(path: string): void {
  const normalized = path.startsWith("/") ? path : `/${path}`;

  if (isProxiedPathname(window.location.pathname)) {
    const targetHash = `#${normalized}`;
    if (window.location.hash === targetHash) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    window.location.hash = targetHash;
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    return;
  }

  if (window.location.pathname === normalized) {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  window.history.pushState({}, "", normalized);
  window.dispatchEvent(new PopStateEvent("popstate"));
  window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
}
