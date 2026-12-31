export type Route =
  | { name: "home" }
  | { name: "product"; slug: string }
  | { name: "terms" }
  | { name: "privacy" }
  | { name: "refunds" }
  | { name: "not-found"; path: string };

export function parseRoute(pathname: string): Route {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean === "/") return { name: "home" };
  if (clean === "/terms") return { name: "terms" };
  if (clean === "/privacy") return { name: "privacy" };
  if (clean === "/refunds") return { name: "refunds" };
  const match = /^\/apps\/([a-z0-9-]+)$/.exec(clean);
  if (match) return { name: "product", slug: match[1] };
  return { name: "not-found", path: clean };
}

export function navigate(path: string): void {
  if (window.location.pathname === path) {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
  window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
}
