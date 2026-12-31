import type { Product } from "../data/products";
import { SITE } from "../data/site";

export function renderCheckoutDrawer(product: Product, completed = false): string {
  const price = product.priceUsd ?? 0;

  if (completed) {
    return `
      <div class="overlay-backdrop" data-close-drawer></div>
      <div class="checkout-drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title">
        <div class="drawer-head">
          <div class="drawer-brand">
            <span class="drawer-eyebrow">POLAR FULFILLMENT PREVIEW</span>
            <h2 class="drawer-title" id="drawer-title">Order Confirmed</h2>
          </div>
          <button type="button" class="icon-close-btn" data-close-drawer aria-label="Close checkout">ESC &times;</button>
        </div>

        <div class="drawer-body">
          <div class="receipt-box">
            <span class="drawer-eyebrow">INSTANT DOWNLOAD + LICENSE ISSUED</span>
            <strong>${product.name} (${product.version})</strong>
            <p style="margin:0; font-size:0.86rem; color:var(--ink-secondary);">
              This previews what buyers immediately see after Polar confirms payment: their downloadable installer and
              unique license key inside Polar's Customer Portal.
            </p>
            <div class="license-key-display" id="preview-license-key">DL-INESSA-9F4A-2026-TEST</div>
            <button type="button" class="btn btn-primary btn-full" data-close-drawer>
              DONE PREVIEWING
            </button>
          </div>
        </div>
      </div>
    `;
  }

  return `
    <div class="overlay-backdrop" data-close-drawer></div>
    <div class="checkout-drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title">
      <div class="drawer-head">
        <div class="drawer-brand">
          <span class="drawer-eyebrow">POLAR CHECKOUT &middot; SANDBOX PREVIEW</span>
          <h2 class="drawer-title" id="drawer-title">${product.name} &mdash; ${product.subtitle}</h2>
        </div>
        <button type="button" class="icon-close-btn" data-close-drawer aria-label="Close checkout">ESC &times;</button>
      </div>

      <div class="drawer-body">
        <div class="sandbox-notice">
          <strong>Preview mode:</strong> No real card is charged. Once you create this product in Polar and paste its
          <code>polarCheckoutUrl</code> into <code>src/data/products.ts</code>, this button opens your live Polar
          Checkout automatically.
        </div>

        <div class="order-summary-box">
          <div class="summary-line">
            <span>${product.name} (${product.formats[0]})</span>
            <strong>$${price.toFixed(2)}</strong>
          </div>
          <div class="summary-line">
            <span>VAT / Sales Tax (Polar MoR)</span>
            <span>Auto-calculated</span>
          </div>
          <div class="summary-line is-total">
            <span>Total</span>
            <span>$${price.toFixed(2)} USD</span>
          </div>
        </div>

        <button type="button" class="apple-pay-mock" data-simulate-pay="${product.slug}" id="mock-apple-pay-btn">
          Pay with Apple Pay (Preview)
        </button>

        <div class="divider-or">OR PAY WITH CARD</div>

        <form class="purchase-actions" data-simulate-form="${product.slug}">
          <div class="form-field">
            <label for="checkout-email">EMAIL FOR DOWNLOAD &amp; LICENSE KEY</label>
            <input id="checkout-email" type="email" value="studio@example.com" required />
          </div>
          <div class="form-field">
            <label for="checkout-card">CARD NUMBER (TEST PREVIEW)</label>
            <input id="checkout-card" type="text" value="4242 •••• •••• 4242" readonly />
          </div>
          <div class="form-row-2">
            <div class="form-field">
              <label for="checkout-exp">EXPIRY</label>
              <input id="checkout-exp" type="text" value="12 / 28" readonly />
            </div>
            <div class="form-field">
              <label for="checkout-cvc">CVC</label>
              <input id="checkout-cvc" type="text" value="424" readonly />
            </div>
          </div>

          <button type="submit" class="btn btn-primary btn-full" id="mock-pay-submit">
            SIMULATE $${price.toFixed(2)} PURCHASE &amp; KEY &rarr;
          </button>
        </form>

        <p class="purchase-fineprint">
          Merchant of Record: Polar Software Inc. &middot; Seller: ${SITE.legalName}<br />
          ${SITE.refundWindowDays}-day refund guarantee &middot; Support: ${SITE.supportEmail}
        </p>
      </div>
    </div>
  `;
}

export function renderPortalPreviewDrawer(): string {
  return `
    <div class="overlay-backdrop" data-close-drawer></div>
    <div class="checkout-drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title">
      <div class="drawer-head">
        <div class="drawer-brand">
          <span class="drawer-eyebrow">POLAR CUSTOMER PORTAL</span>
          <h2 class="drawer-title" id="drawer-title">My Downloads &amp; Keys</h2>
        </div>
        <button type="button" class="icon-close-btn" data-close-drawer aria-label="Close portal preview">ESC &times;</button>
      </div>

      <div class="drawer-body">
        <div class="sandbox-notice">
          <strong>Ready to connect:</strong> Once your Polar organization is created, paste your Customer Portal link
          into <code>SITE.polarPortalUrl</code> in <code>src/data/site.ts</code>.
        </div>
        <p style="margin:0; font-size:0.9rem; color:var(--ink-secondary); line-height:1.55;">
          Buyers use Polar's hosted Customer Portal with a one-time email sign-in link (no passwords to manage) to:
        </p>
        <ul class="included-list">
          <li><span class="included-check">[+]</span><span>Re-download VST3, M4L, and macOS installers anytime</span></li>
          <li><span class="included-check">[+]</span><span>View and copy issued license keys</span></li>
          <li><span class="included-check">[+]</span><span>Manage Always Here cloud subscriptions &amp; tax invoices</span></li>
        </ul>
        <button type="button" class="btn btn-secondary btn-full" data-close-drawer>CLOSE</button>
      </div>
    </div>
  `;
}

export function renderLightbox(product: Product): string {
  return `
    <div class="overlay-backdrop" data-close-lightbox></div>
    <div class="lightbox-panel" role="dialog" aria-modal="true" aria-labelledby="lightbox-title">
      <div class="lightbox-head">
        <div class="drawer-brand">
          <span class="drawer-eyebrow">${product.index} // ${product.categoryLabel}</span>
          <h2 class="drawer-title" id="lightbox-title">${product.name} &mdash; ${product.subtitle}</h2>
        </div>
        <button type="button" class="icon-close-btn" data-close-lightbox aria-label="Close image preview">ESC &times;</button>
      </div>
      <div class="lightbox-screen">
        <img src="${product.image}" alt="${product.imageAlt}" />
      </div>
    </div>
  `;
}
