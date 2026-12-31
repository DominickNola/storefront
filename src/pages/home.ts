import { PRODUCTS, getFlagshipProduct, type Product } from "../data/products";

export type CatalogFilter = "all" | "available" | "coming-soon";

function dotClassFor(product: Product): string {
  if (product.status === "coming-soon") return "dot-muted";
  if (product.accent === "teal") return "dot-teal";
  if (product.accent === "ink") return "dot-ink";
  return "dot-orange";
}

function renderProductCard(product: Product): string {
  const isAvailable = product.status === "available";
  const priceText =
    isAvailable && product.priceUsd !== null ? `$${product.priceUsd}` : "COMING SOON";
  const statusLabel = isAvailable ? "AVAILABLE" : "COMING SOON";
  const tagsHtml = product.tags
    .map((tag) => `<span class="tag-pill">${tag}</span>`)
    .join("");

  const actionHtml = isAvailable
    ? `
        <a href="/apps/${product.slug}" data-nav="/apps/${product.slug}" class="btn btn-secondary btn-sm" id="card-view-${product.slug}">
          DETAILS
        </a>
        <button type="button" class="btn btn-primary btn-sm" data-checkout="${product.slug}" id="card-buy-${product.slug}">
          BUY &#8599;
        </button>
      `
    : `
        <a href="/apps/${product.slug}" data-nav="/apps/${product.slug}" class="btn btn-secondary btn-sm" id="card-preview-${product.slug}">
          PREVIEW &rarr;
        </a>
      `;

  return `
    <article
      class="product-card ${isAvailable ? "" : "is-coming-soon"}"
      data-status="${product.status}"
      id="product-card-${product.slug}"
    >
      <div class="card-head">
        <span class="card-code">
          <span class="dot ${dotClassFor(product)}" aria-hidden="true"></span>
          <span>${product.index} // ${product.categoryLabel}</span>
        </span>
        <span class="card-status ${isAvailable ? "is-live" : ""}">${statusLabel}</span>
      </div>

      <a
        href="/apps/${product.slug}"
        data-nav="/apps/${product.slug}"
        class="card-screen-link"
        aria-label="Open ${product.name} product page"
      >
        <div class="oled-bezel">
          <div class="oled-screen">
            <img src="${product.image}" alt="${product.imageAlt}" loading="lazy" decoding="async" />
          </div>
        </div>
      </a>

      <div class="card-body">
        <div class="card-title-row">
          <a href="/apps/${product.slug}" data-nav="/apps/${product.slug}">
            <h3 class="card-title">${product.name}</h3>
          </a>
          <span class="card-price ${isAvailable ? "" : "is-tbd"}">${priceText}</span>
        </div>
        <p class="card-tagline">${product.tagline}</p>
        <div class="tag-row">${tagsHtml}</div>
      </div>

      <div class="card-footer">
        <div class="vent-mark" aria-hidden="true">
          <span class="vent-bars"><i></i><i></i><i></i><i></i><i></i><i></i></span>
          <span class="dot ${dotClassFor(product)}"></span>
        </div>
        <div class="card-actions">
          ${actionHtml}
        </div>
      </div>
    </article>
  `;
}

export function renderHomePage(filter: CatalogFilter = "all"): string {
  const flagship = getFlagshipProduct();
  const visibleProducts = PRODUCTS.filter((p) =>
    filter === "all" ? true : p.status === filter,
  );
  const liveCount = PRODUCTS.filter((p) => p.status === "available").length;
  const soonCount = PRODUCTS.filter((p) => p.status === "coming-soon").length;

  return `
    <!-- Concept B Flagship Split Hero rendered in Concept A Hardware Ash palette -->
    <section class="hero-split" aria-label="Flagship release">
      <div class="hero-copy">
        <p class="hero-eyebrow">
          ${flagship.index} // FLAGSHIP VST3 RELEASE &mdash; <strong>AVAILABLE NOW</strong>
        </p>

        <h1 class="hero-title">
          PRECISION SOFTWARE FOR STUDIO, STAGE &amp; CLOUD
        </h1>

        <p class="hero-desc">
          Hardware-inspired instruments, live booth utilities, and edge-native apps built by Dominick Licciardi.
          Launching first with <strong>${flagship.name}</strong> &mdash; a deterministic O(1) C++20 harmonic workstation VST3.
        </p>

        <div class="hero-actions">
          <button
            type="button"
            class="btn btn-primary"
            data-checkout="${flagship.slug}"
            id="hero-buy-btn"
          >
            GET ${flagship.name.toUpperCase()} VST3 &mdash; $${flagship.priceUsd} &#8599;
          </button>

          <a
            href="/apps/${flagship.slug}"
            data-nav="/apps/${flagship.slug}"
            class="btn btn-secondary"
            id="hero-details-btn"
          >
            EXPLORE ${flagship.name.toUpperCase()} &rarr;
          </a>

          ${
            flagship.demoUrl
              ? `
                <a
                  href="${flagship.demoUrl}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn-secondary"
                  id="hero-demo-btn"
                >
                  WEB DEMO &#8599;
                </a>
              `
              : ""
          }
        </div>

        <div class="hero-trust" aria-label="Storefront guarantees">
          <span class="trust-item">
            <span class="dot dot-orange" aria-hidden="true"></span>
            INSTANT DOWNLOAD
          </span>
          <span class="trust-item">
            <span class="dot dot-teal" aria-hidden="true"></span>
            LICENSE KEY DELIVERY
          </span>
          <span class="trust-item">
            <span class="dot dot-ink" aria-hidden="true"></span>
            GLOBAL VAT HANDLED BY POLAR
          </span>
        </div>
      </div>

      <a
        href="/apps/${flagship.slug}"
        data-nav="/apps/${flagship.slug}"
        class="hero-showcase"
        id="hero-showcase-link"
        aria-label="Inspect ${flagship.name} VST3 details"
      >
        <div class="showcase-topbar">
          <span class="showcase-label">
            <span class="dot dot-teal" aria-hidden="true"></span>
            <span>${flagship.viewportHeader}</span>
          </span>
          <span class="showcase-price-tag">$${flagship.priceUsd} ${flagship.billingLabel}</span>
        </div>

        <div class="oled-bezel">
          <div class="oled-screen">
            <img src="${flagship.image}" alt="${flagship.imageAlt}" />
          </div>
        </div>

        <div class="showcase-foot">
          <span>${flagship.viewportFooter}</span>
          <span class="showcase-inspect">OPEN PAGE &rarr;</span>
        </div>
      </a>
    </section>

    <!-- 4-Column Hardware Product Shelf -->
    <section class="catalog-section" aria-label="Software catalog">
      <div class="catalog-head">
        <div class="catalog-title-group">
          <h2 class="section-heading">CATALOG // 01&ndash;04</h2>
          <span class="section-meta">CLICK ANY MODULE FOR FULL SPECS &amp; DOWNLOADS</span>
        </div>

        <div class="filter-bay" role="tablist" aria-label="Filter catalog by release status">
          <button
            type="button"
            class="filter-btn ${filter === "all" ? "is-active" : ""}"
            data-filter="all"
            id="filter-all"
          >
            ALL 0${PRODUCTS.length}
          </button>
          <button
            type="button"
            class="filter-btn ${filter === "available" ? "is-active" : ""}"
            data-filter="available"
            id="filter-available"
          >
            <span class="dot dot-teal" aria-hidden="true"></span>
            LIVE 0${liveCount}
          </button>
          <button
            type="button"
            class="filter-btn ${filter === "coming-soon" ? "is-active" : ""}"
            data-filter="coming-soon"
            id="filter-coming-soon"
          >
            <span class="dot dot-muted" aria-hidden="true"></span>
            COMING SOON 0${soonCount}
          </button>
        </div>
      </div>

      <div class="product-shelf" id="product-shelf">
        ${visibleProducts.map(renderProductCard).join("")}
      </div>
    </section>

    <!-- Compact Hardware Ash Engineering Bay -->
    <section class="studio-bay" aria-label="Delivery and licensing principles">
      <div class="bay-cell">
        <span class="bay-cell-code">01 // DIRECT FULFILLMENT</span>
        <h3 class="bay-cell-title">Own Your Studio Tools</h3>
        <p class="bay-cell-text">
          Audio plugins and stage utilities ship as clean one-time purchases with instant Polar downloads and self-serve receipts.
        </p>
      </div>
      <div class="bay-cell">
        <span class="bay-cell-code">02 // ZERO BLOAT</span>
        <h3 class="bay-cell-title">Engineered for Live Reliability</h3>
        <p class="bay-cell-text">
          C++20 deterministic DSP, native macOS &amp; iPad hardware performance, and Cloudflare edge cloud apps &mdash; no heavyweight DRM.
        </p>
      </div>
      <div class="bay-cell">
        <span class="bay-cell-code">03 // MERCHANT OF RECORD</span>
        <h3 class="bay-cell-title">Global Tax &amp; 14-Day Refunds</h3>
        <p class="bay-cell-text">
          Polar handles VAT, sales tax, cards, and Apple Pay worldwide. Re-download builds and keys anytime from My Downloads.
        </p>
      </div>
    </section>
  `;
}
