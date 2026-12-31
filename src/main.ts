import "./styles/main.css";
import { renderFooter, renderHeader } from "./components/chrome";
import {
  renderCheckoutDrawer,
  renderLightbox,
  renderPortalPreviewDrawer,
} from "./components/overlays";
import { getProductBySlug } from "./data/products";
import { SITE } from "./data/site";
import { renderHomePage, type CatalogFilter } from "./pages/home";
import { renderPrivacyPage, renderRefundsPage, renderTermsPage } from "./pages/legal";
import { renderProductPage } from "./pages/product";
import { navigate, parseRoute, type Route } from "./router";

let activeFilter: CatalogFilter = "all";

const appEl = document.getElementById("app") as HTMLDivElement;

function updateDocumentMeta(route: Route): void {
  const descMeta = document.querySelector<HTMLMetaElement>('meta[name="description"]');

  if (route.name === "home") {
    document.title = `${SITE.monogram} — Precision Software for Studio, Stage & Cloud`;
    if (descMeta) {
      descMeta.content = `Independent audio instruments, live stage tools, and cloud software by ${SITE.legalName}.`;
    }
    return;
  }

  if (route.name === "product") {
    const product = getProductBySlug(route.slug);
    if (product) {
      document.title = `${product.name} — ${SITE.monogram} // ${SITE.legalName}`;
      if (descMeta) descMeta.content = product.tagline;
      return;
    }
  }

  if (route.name === "terms") {
    document.title = `Terms of Service — ${SITE.monogram}`;
  } else if (route.name === "privacy") {
    document.title = `Privacy Policy — ${SITE.monogram}`;
  } else if (route.name === "refunds") {
    document.title = `Refund Policy — ${SITE.monogram}`;
  } else {
    document.title = `Not Found — ${SITE.monogram}`;
  }
}

function renderNotFound(path: string): string {
  return `
    <article class="legal-article">
      <h1>Module Not Found</h1>
      <p class="legal-updated">ROUTE // ${path.toUpperCase()}</p>
      <p>The page you requested isn't in the catalog yet.</p>
      <div>
        <a href="/" data-nav="/" class="btn btn-primary">RETURN TO CATALOG &rarr;</a>
      </div>
    </article>
  `;
}

function renderPageBody(route: Route): string {
  switch (route.name) {
    case "home":
      return renderHomePage(activeFilter);
    case "product": {
      const product = getProductBySlug(route.slug);
      return product ? renderProductPage(product) : renderNotFound(`/apps/${route.slug}`);
    }
    case "terms":
      return renderTermsPage();
    case "privacy":
      return renderPrivacyPage();
    case "refunds":
      return renderRefundsPage();
    case "not-found":
      return renderNotFound(route.path);
  }
}

function render(): void {
  const route = parseRoute(window.location.pathname, window.location.hash);
  updateDocumentMeta(route);

  appEl.innerHTML = `
    <div class="chassis">
      ${renderHeader(route)}
      <main class="page-main" id="page-main">
        ${renderPageBody(route)}
      </main>
      ${renderFooter()}
    </div>
    <div class="overlay-root" id="drawer-root" hidden></div>
    <div class="lightbox-root" id="lightbox-root" hidden></div>
  `;
}

function openCheckout(slug: string): void {
  const product = getProductBySlug(slug);
  if (!product) return;

  // When a live/sandbox Polar Checkout URL is configured, launch Polar directly.
  if (product.polarCheckoutUrl) {
    window.open(product.polarCheckoutUrl, "_blank", "noopener,noreferrer");
    return;
  }

  const drawerRoot = document.getElementById("drawer-root");
  if (!drawerRoot) return;
  drawerRoot.innerHTML = renderCheckoutDrawer(product, false);
  drawerRoot.hidden = false;
  document.body.style.overflow = "hidden";
}

function completePreviewCheckout(slug: string): void {
  const product = getProductBySlug(slug);
  const drawerRoot = document.getElementById("drawer-root");
  if (!product || !drawerRoot) return;
  drawerRoot.innerHTML = renderCheckoutDrawer(product, true);
}

function openPortalPreview(): void {
  const drawerRoot = document.getElementById("drawer-root");
  if (!drawerRoot) return;
  drawerRoot.innerHTML = renderPortalPreviewDrawer();
  drawerRoot.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeDrawer(): void {
  const drawerRoot = document.getElementById("drawer-root");
  if (!drawerRoot) return;
  drawerRoot.hidden = true;
  drawerRoot.innerHTML = "";
  document.body.style.overflow = "";
}

function openLightbox(slug: string): void {
  const product = getProductBySlug(slug);
  const lightboxRoot = document.getElementById("lightbox-root");
  if (!product || !lightboxRoot) return;
  lightboxRoot.innerHTML = renderLightbox(product);
  lightboxRoot.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLightbox(): void {
  const lightboxRoot = document.getElementById("lightbox-root");
  if (!lightboxRoot) return;
  lightboxRoot.hidden = true;
  lightboxRoot.innerHTML = "";
  document.body.style.overflow = "";
}

/* Global delegated interaction handlers */
document.addEventListener("click", (event) => {
  const target = event.target as HTMLElement | null;
  if (!target) return;

  const navLink = target.closest<HTMLElement>("[data-nav]");
  if (navLink) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const path = navLink.dataset.nav;
    if (path) navigate(path);
    return;
  }

  const filterBtn = target.closest<HTMLElement>("[data-filter]");
  if (filterBtn) {
    const nextFilter = filterBtn.dataset.filter as CatalogFilter;
    if (nextFilter) {
      activeFilter = nextFilter;
      render();
    }
    return;
  }

  const checkoutBtn = target.closest<HTMLElement>("[data-checkout]");
  if (checkoutBtn) {
    const slug = checkoutBtn.dataset.checkout;
    if (slug) openCheckout(slug);
    return;
  }

  const simPayBtn = target.closest<HTMLElement>("[data-simulate-pay]");
  if (simPayBtn) {
    const slug = simPayBtn.dataset.simulatePay;
    if (slug) completePreviewCheckout(slug);
    return;
  }

  const portalBtn = target.closest<HTMLElement>('[data-action="portal-info"]');
  if (portalBtn) {
    event.preventDefault();
    openPortalPreview();
    return;
  }

  const lightboxBtn = target.closest<HTMLElement>("[data-lightbox]");
  if (lightboxBtn) {
    const slug = lightboxBtn.dataset.lightbox;
    if (slug) openLightbox(slug);
    return;
  }

  if (target.closest("[data-close-drawer]")) {
    closeDrawer();
    return;
  }

  if (target.closest("[data-close-lightbox]")) {
    closeLightbox();
  }
});

document.addEventListener("submit", (event) => {
  const form = event.target as HTMLFormElement | null;
  if (!form || !form.dataset.simulateForm) return;
  event.preventDefault();
  completePreviewCheckout(form.dataset.simulateForm);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeDrawer();
    closeLightbox();
  }
});

window.addEventListener("popstate", render);
window.addEventListener("hashchange", render);

render();
