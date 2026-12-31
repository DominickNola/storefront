import { SITE } from "../data/site";

export function renderTermsPage(): string {
  return `
    <div class="breadcrumb-bar">
      <a href="/" data-nav="/" class="back-link">&larr; ALL APPS <span aria-hidden="true">/</span> <span class="crumb-current">TERMS OF SERVICE</span></a>
    </div>

    <article class="legal-article">
      <h1>Terms of Service</h1>
      <p class="legal-updated">EFFECTIVE: DECEMBER 2026 &middot; ${SITE.legalName.toUpperCase()} (${SITE.domain.toUpperCase()})</p>

      <p>
        These Terms of Service govern your purchase and use of digital software, audio plugins, studio tools, and cloud
        applications published by <strong>${SITE.legalName}</strong> ("DL") at <strong>${SITE.domain}</strong>.
      </p>

      <h2>1. Merchant of Record &amp; Billing</h2>
      <p>
        All orders, payment processing, global sales tax/VAT calculation, invoicing, and subscription billing are
        handled by <strong>Polar Software Inc. ("Polar")</strong> acting as our Merchant of Record. When you complete a
        purchase, your order receipt and tax invoice are issued by Polar.
      </p>

      <h2>2. Software License Grant</h2>
      <ul>
        <li>
          <strong>One-time audio plugins &amp; desktop tools:</strong> Upon payment, you receive a personal,
          non-exclusive, non-transferable license to install and use the software on up to three (3) personal studio
          computers for commercial and non-commercial audio or visual production.
        </li>
        <li>
          <strong>Cloud applications:</strong> Access to cloud-hosted apps (such as Always Here) is governed by your
          active subscription or pass tier and remains active while billing is in good standing.
        </li>
        <li>
          <strong>Restrictions:</strong> You may not redistribute, resell, share license keys publicly, or repackage
          installers for third-party distribution.
        </li>
      </ul>

      <h2>3. Updates &amp; Support</h2>
      <p>
        One-time purchases include all minor version updates within the purchased major release (e.g., all v1.x updates)
        delivered through the Polar Customer Portal. For technical help, email
        <a href="mailto:${SITE.supportEmail}">${SITE.supportEmail}</a>.
      </p>

      <h2>4. Refunds</h2>
      <p>
        Purchases are backed by our <a href="/refunds" data-nav="/refunds">${SITE.refundWindowDays}-Day Refund Policy</a>.
      </p>
    </article>
  `;
}

export function renderPrivacyPage(): string {
  return `
    <div class="breadcrumb-bar">
      <a href="/" data-nav="/" class="back-link">&larr; ALL APPS <span aria-hidden="true">/</span> <span class="crumb-current">PRIVACY POLICY</span></a>
    </div>

    <article class="legal-article">
      <h1>Privacy Policy</h1>
      <p class="legal-updated">EFFECTIVE: DECEMBER 2026 &middot; ${SITE.legalName.toUpperCase()} (${SITE.domain.toUpperCase()})</p>

      <p>
        <strong>${SITE.legalName}</strong> respects your privacy. This storefront is intentionally lightweight and does
        not run third-party ad trackers or sell customer data.
      </p>

      <h2>1. Data Collected During Checkout</h2>
      <p>
        Payment details, billing addresses, and tax information are collected and processed directly by
        <strong>Polar</strong> as our Merchant of Record. We never see or store your raw credit card number. Polar
        shares your purchase email, order status, and license/subscription state with us solely to deliver downloads,
        validate licenses, and provide support.
      </p>

      <h2>2. Local Studio Software</h2>
      <p>
        Local audio plugins and stage applications run on your own hardware. Where license key validation is used, only
        your license key and basic activation metadata are sent to Polar's validation endpoint &mdash; never your audio,
        MIDI, projects, or personal files.
      </p>

      <h2>3. Contact &amp; Deletion Requests</h2>
      <p>
        You can request access to or deletion of your support records anytime by emailing
        <a href="mailto:${SITE.supportEmail}">${SITE.supportEmail}</a>.
      </p>
    </article>
  `;
}

export function renderRefundsPage(): string {
  return `
    <div class="breadcrumb-bar">
      <a href="/" data-nav="/" class="back-link">&larr; ALL APPS <span aria-hidden="true">/</span> <span class="crumb-current">REFUND POLICY</span></a>
    </div>

    <article class="legal-article">
      <h1>${SITE.refundWindowDays}-Day Refund Policy</h1>
      <p class="legal-updated">EFFECTIVE: DECEMBER 2026 &middot; ${SITE.legalName.toUpperCase()} (${SITE.domain.toUpperCase()})</p>

      <p>
        Try the interactive web demo whenever available &mdash; and if a paid plugin, studio tool, or subscription isn't
        working in your setup, we keep refunds straightforward.
      </p>

      <h2>Eligibility</h2>
      <ul>
        <li>
          <strong>One-time software purchases:</strong> Full refund within <strong>${SITE.refundWindowDays} days</strong>
          of purchase if the software doesn't fit your studio workflow or has an unresolved technical issue on your
          system. Upon refund, the associated license key is deactivated.
        </li>
        <li>
          <strong>Cloud subscriptions:</strong> Cancel anytime from your Polar Customer Portal to stop future renewals.
          First-time subscription charges are eligible for a full refund within ${SITE.refundWindowDays} days.
        </li>
        <li>
          <strong>Apple App Store purchases:</strong> iPad apps purchased through the Apple App Store are refunded
          directly through Apple's standard App Store refund process.
        </li>
      </ul>

      <h2>How to Request a Refund</h2>
      <p>
        Email <a href="mailto:${SITE.supportEmail}">${SITE.supportEmail}</a> with your Polar order receipt email and
        we'll process your refund promptly.
      </p>
    </article>
  `;
}
