import { describe, expect, it } from "vitest";
import { resolveAssetUrl } from "../src/data/assets";
import { PRODUCTS, getFlagshipProduct, getProductBySlug } from "../src/data/products";
import { parseRoute } from "../src/router";

describe("storefront catalog", () => {
  it("contains the 4 planned launch products with unique slugs", () => {
    expect(PRODUCTS.map((p) => p.slug)).toEqual([
      "inessa",
      "spaceprint",
      "prolink-stage",
      "always-here",
    ]);
    expect(new Set(PRODUCTS.map((p) => p.slug)).size).toBe(PRODUCTS.length);
  });

  it("launches with Inessa as the live flagship product and the other 3 as coming soon", () => {
    const flagship = getFlagshipProduct();
    expect(flagship.slug).toBe("inessa");
    expect(flagship.status).toBe("available");
    expect(flagship.priceUsd).toBeGreaterThan(0);

    const comingSoon = PRODUCTS.filter((p) => p.status === "coming-soon");
    expect(comingSoon.map((p) => p.slug)).toEqual([
      "spaceprint",
      "prolink-stage",
      "always-here",
    ]);
  });

  it("resolves every product slug and legal route cleanly", () => {
    for (const product of PRODUCTS) {
      expect(getProductBySlug(product.slug)).toBeDefined();
      expect(parseRoute(`/apps/${product.slug}`)).toEqual({
        name: "product",
        slug: product.slug,
      });
    }
    expect(parseRoute("/")).toEqual({ name: "home" });
    expect(parseRoute("/terms")).toEqual({ name: "terms" });
    expect(parseRoute("/privacy")).toEqual({ name: "privacy" });
    expect(parseRoute("/refunds")).toEqual({ name: "refunds" });
    expect(parseRoute("/https://preview.usercontent.goog/abc-123")).toEqual({ name: "home" });
    expect(parseRoute("/https://preview.usercontent.goog/abc-123", "#/apps/inessa")).toEqual({
      name: "product",
      slug: "inessa",
    });
  });

  it("preserves proxy path prefixes and subpaths when resolving image URLs", () => {
    expect(
      resolveAssetUrl(
        "/src/assets/inessa.jpg",
        "https://proxy.googleusercontent.goog/uuid-123/src/data/assets.ts",
      ),
    ).toBe("https://proxy.googleusercontent.goog/uuid-123/src/assets/inessa.jpg");

    expect(
      resolveAssetUrl(
        "/assets/inessa-123.jpg",
        "https://dominicklicciardi.com/assets/index-abc.js",
      ),
    ).toBe("https://dominicklicciardi.com/assets/inessa-123.jpg");

    expect(
      resolveAssetUrl(
        "/assets/inessa-123.jpg",
        "https://dominicknola.github.io/storefront/assets/index-abc.js",
      ),
    ).toBe("https://dominicknola.github.io/storefront/assets/inessa-123.jpg");
  });
});
