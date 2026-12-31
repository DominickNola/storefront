import { SITE } from "../data/site";
import type { Route } from "../router";

export function renderHeader(route: Route): string {
  const isHome = route.name === "home";
  const isInessa = route.name === "product" && route.slug === "inessa";
  const isAlwaysHere = route.name === "product" && route.slug === "always-here";

  const portalAttrs = SITE.polarPortalUrl
    ? `href="${SITE.polarPortalUrl}" target="_blank" rel="noopener noreferrer"`
    : `href="#portal-preview" data-action="portal-info"`;

  return `
    <header class="site-header" aria-label="Site navigation">
      <a href="/" class="brand-lockup" data-nav="/" id="brand-home-link">
        <span class="status-led" aria-hidden="true"></span>
        <span class="brand-monogram">${SITE.monogram}</span>
        <span class="brand-divider" aria-hidden="true">//</span>
        <span class="brand-sub">${SITE.legalName}</span>
      </a>

      <nav class="site-nav" aria-label="Primary">
        <a href="/" data-nav="/" class="nav-link ${isHome ? "is-active" : ""}" id="nav-catalog">CATALOG</a>
        <a href="/apps/inessa" data-nav="/apps/inessa" class="nav-link ${isInessa ? "is-active" : ""}" id="nav-inessa">INESSA VST3</a>
        <a href="/apps/always-here" data-nav="/apps/always-here" class="nav-link ${isAlwaysHere ? "is-active" : ""}" id="nav-always-here">ALWAYS HERE</a>
        <a href="mailto:${SITE.supportEmail}" class="nav-link" id="nav-support">SUPPORT</a>
      </nav>

      <div class="header-right">
        <a ${portalAttrs} class="portal-btn" id="header-portal-btn">
          <span>MY DOWNLOADS</span>
          <span aria-hidden="true">&#8599;</span>
        </a>
        <span class="online-readout" aria-label="Store status">
          <span class="dot dot-teal" aria-hidden="true"></span>
          <span>INESSA LIVE</span>
        </span>
      </div>
    </header>
  `;
}

export function renderFooter(): string {
  return `
    <footer class="site-footer" aria-label="Site footer">
      <div class="footer-left">
        <span class="footer-brand">${SITE.monogram} // ${SITE.domain.toUpperCase()}</span>
        <span aria-hidden="true">&middot;</span>
        <span>&copy; ${SITE.year} ${SITE.legalName}</span>
      </div>

      <div class="footer-links">
        <a href="/terms" data-nav="/terms" id="footer-terms">TERMS</a>
        <a href="/privacy" data-nav="/privacy" id="footer-privacy">PRIVACY</a>
        <a href="/refunds" data-nav="/refunds" id="footer-refunds">${SITE.refundWindowDays}-DAY REFUNDS</a>
        <a href="mailto:${SITE.supportEmail}" id="footer-email">${SITE.supportEmail.toUpperCase()}</a>
      </div>
    </footer>
  `;
}
