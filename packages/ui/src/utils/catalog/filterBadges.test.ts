import { describe, expect, it } from "vitest";
import {
  countBrandFiltersBadge,
  countMotoFiltersBadge,
  countTaxonomyFiltersBadge,
  parseBrandCatalogSearchParams,
  parseMotoCatalogSearchParams,
} from "./index.js";

describe("filter badges — hist / descatalogadas", () => {
  it("counts hist=1 for brands, motos, and taxonomy", () => {
    const brand = parseBrandCatalogSearchParams({ hist: "1" });
    const moto = parseMotoCatalogSearchParams({ hist: "1" });
    expect(countBrandFiltersBadge(brand)).toBe(1);
    expect(countMotoFiltersBadge(moto)).toBe(1);
    expect(countTaxonomyFiltersBadge({ includeHistorical: true })).toBe(1);
  });

  it("does not count default availability", () => {
    expect(countBrandFiltersBadge({})).toBe(0);
    expect(countBrandFiltersBadge(parseBrandCatalogSearchParams({}))).toBe(0);
    expect(countMotoFiltersBadge(parseMotoCatalogSearchParams({}))).toBe(0);
    expect(countTaxonomyFiltersBadge({})).toBe(0);
  });

  it("stacks hist with other facets", () => {
    expect(
      countBrandFiltersBadge({
        includeHistorical: true,
        tipos: ["scooter"],
        clases: ["scooter"],
      }),
    ).toBe(3);
    expect(
      countMotoFiltersBadge({
        includeHistorical: true,
        marcas: ["honda", "yamaha"],
      }),
    ).toBe(3);
  });
});
