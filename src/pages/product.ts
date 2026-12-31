import { PRODUCTS, type Product } from "../data/products";
import { SITE } from "../data/site";

export function renderProductPage(product: Product): string {
  const isAvailable = product.status === "available";
  const otherProducts = PRODUCTS.filter((p) => p.slug !== product.slug);

  const includedHtml = product.included
    .map(
      (item) => `
        <li>
          <span class="included-check" aria-hidden="true">[+]</span>
          <span>${item}</span>
        </li>
      `,
    )
    .join("");

  const highlightsHtml = product.highlights
    .map(
      (h) => `
        <div class="highlight-card">
          <span class="highlight-code">${h.code}</span>
          <h3 class="highlight-title">${h.title}</h3>
          <p class="highlight-detail">${h.detail}</p>
        </div>
      `,
    )
    .join("");

  const specsHtml = product.requirements
    .map(
      (spec) => `
        <div class="spec-row">
          <dt>${spec.label}</dt>
          <dd>${spec.value}</dd>
        </div>
      `,
    )
    .join("");

  const notifySubject = encodeURIComponent(`Notify me when ${product.name} launches`);
  const notifyBody = encodeURIComponent(
    `Hi Dominick,\n\nPlease let me know when ${product.name} is ready for release on ${SITE.domain}.\n`,
  );

  const purchaseCardHtml = isAvailable
    ? `
        <div class="license-option">
          <div class="license-top">
            <span class="license-name">Single Studio License</span>
            <span class="license-price">$${product.priceUsd}</span>
          </div>
          <span class="license-meta">
            One-time payment &middot; ${product.formats[0]} &middot; Lifetime ${product.version} updates
          </span>
        </div>

        <div class="purchase-actions">
          <button
            type="button"
            class="btn btn-primary btn-full"
            data-checkout="${product.slug}"
            id="product-checkout-btn"
          >
            CHECKOUT WITH POLAR &mdash; $${product.priceUsd} &#8599;
          </button>

          ${
            product.demoUrl
              ? `
                <a
                  href="${product.demoUrl}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn-secondary btn-full"
                  id="product-demo-btn"
                >
                  ${product.demoLabel ?? "OPEN LIVE DEMO"} &#8599;
                </a>
              `
              : ""
          }
        </div>

        <p class="purchase-fineprint">
          Instant download &amp; license key delivered immediately via Polar.<br />
          VAT &amp; sales tax calculated automatically at checkout &middot; ${SITE.refundWindowDays}-day refund policy.
        </p>
      `
    : `
        <div class="license-option is-muted">
          <div class="license-top">
            <span class="license-name">Release Verification</span>
            <span class="license-price">SOON</span>
          </div>
          <span class="license-meta">
            ${
              product.externalStoreNote ??
              `${product.name} is in final pre-release testing before checkout opens.`
            }
          </span>
        </div>

        <div class="purchase-actions">
          <a
            href="mailto:${SITE.supportEmail}?subject=${notifySubject}&body=${notifyBody}"
            class="btn btn-dark btn-full"
            id="product-notify-btn"
          >
            EMAIL ME ON RELEASE &#8599;
          </a>

          ${
            product.demoUrl
              ? `
                <a
                  href="${product.demoUrl}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn-secondary btn-full"
                  id="product-preview-btn"
                >
                  ${product.demoLabel ?? "OPEN INTERACTIVE PREVIEW"} &#8599;
                </a>
              `
              : ""
          }
        </div>

        <p class="purchase-fineprint">
          Shipping soon on ${SITE.domain} with Polar Merchant of Record billing.<br />
          Want early beta access? Reach out at ${SITE.supportEmail}.
        </p>
      `;

  const otherHtml = otherProducts
    .map(
      (other) => `
        <a href="/apps/${other.slug}" data-nav="/apps/${other.slug}" class="mini-card" id="related-${other.slug}">
          <div class="mini-card-meta">
            <span class="mini-card-code">${other.index} // ${other.status === "available" ? `$${other.priceUsd} LIVE` : "COMING SOON"}</span>
            <span class="mini-card-name">${other.name}</span>
          </div>
          <span aria-hidden="true">&rarr;</span>
        </a>
      `,
    )
    .join("");

  return `
    <div class="breadcrumb-bar">
      <a href="/" data-nav="/" class="back-link" id="back-to-catalog">
        &larr; ALL APPS <span aria-hidden="true">/</span>
        <span class="crumb-current">${product.index} ${product.name.toUpperCase()}</span>
      </a>
      <span>${product.categoryLabel} // ${product.version}</span>
    </div>

    <div class="product-layout">
      <!-- Left 58%: Visual Showcase + Included Manifest + Architecture + Specs -->
      <div class="product-left">
        <section class="product-visual-card" aria-label="${product.name} interface preview">
          <div class="visual-toolbar">
            <span class="showcase-label">
              <span class="dot ${isAvailable ? "dot-teal" : "dot-muted"}" aria-hidden="true"></span>
              <span>${product.viewportHeader}</span>
            </span>
            <button
              type="button"
              class="inspect-btn"
              data-lightbox="${product.slug}"
              id="product-inspect-btn"
            >
              INSPECT FULL SIZE &#8599;
            </button>
          </div>

          <div class="oled-bezel">
            <div class="oled-screen">
              <img src="${product.image}" alt="${product.imageAlt}" />
            </div>
          </div>

          <div class="showcase-foot">
            <span>${product.viewportFooter}</span>
            <span>${product.formats.join(" · ")}</span>
          </div>
        </section>

        <section class="included-bay" aria-label="Included with ${product.name}">
          <h2 class="bay-heading">WHAT'S INCLUDED</h2>
          <ul class="included-list">
            ${includedHtml}
          </ul>
        </section>

        <section aria-label="${product.name} core highlights">
          <div class="highlights-grid">
            ${highlightsHtml}
          </div>
        </section>

        <section class="specs-table-wrap" aria-label="Technical specifications">
          <h2 class="bay-heading">TECHNICAL SPECIFICATIONS</h2>
          <dl class="specs-list">
            ${specsHtml}
          </dl>
        </section>
      </div>

      <!-- Right 42%: Sticky Purchase / Release Panel -->
      <aside class="purchase-panel" aria-label="Purchase ${product.name}">
        <div class="purchase-status-row">
          <span class="status-badge ${isAvailable ? "" : "is-soon"}">
            <span class="dot ${isAvailable ? "dot-teal" : "dot-muted"}" aria-hidden="true"></span>
            <span>${isAvailable ? "AVAILABLE NOW" : "COMING SOON"}</span>
          </span>
          <span class="version-pill">${product.version}</span>
        </div>

        <h1 class="purchase-title">${product.name}</h1>
        <p class="purchase-subtitle">${product.subtitle}</p>
        <p class="purchase-summary">${product.summary}</p>

        <div class="tag-row">
          ${product.tags.map((t) => `<span class="tag-pill">${t}</span>`).join("")}
        </div>

        ${purchaseCardHtml}
      </aside>
    </div>

    <section class="other-products-strip" aria-label="More in the DL catalog">
      <span class="bay-heading">MORE IN THE DL CATALOG</span>
      <div class="mini-shelf">
        ${otherHtml}
      </div>
    </section>
  `;
}
