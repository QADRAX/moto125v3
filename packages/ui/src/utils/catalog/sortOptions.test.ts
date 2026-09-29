import { describe, expect, it } from "vitest";
import {
  asArticleSort,
  asBrandSort,
  asMotoSort,
  articleSortOptions,
  brandSortOptions,
  motoSortOptions,
  parseArticleCatalogSearchParams,
  parseBrandCatalogSearchParams,
  parseMotoCatalogSearchParams,
  serializeArticleCatalogQuery,
  serializeBrandCatalogQuery,
  serializeMotoCatalogQuery,
} from "./index.js";
import { esMessages } from "../../messages/es.js";

describe("catalog sort options", () => {
  it("exposes asc/desc pairs for name, year, date, and title", () => {
    expect(motoSortOptions(esMessages.catalog).map((o) => o.value)).toEqual([
      "default",
      "name-asc",
      "name-desc",
      "year-desc",
      "year-asc",
    ]);
    expect(brandSortOptions(esMessages.catalog).map((o) => o.value)).toEqual([
      "default",
      "name-asc",
      "name-desc",
    ]);
    expect(articleSortOptions(esMessages.catalog).map((o) => o.value)).toEqual([
      "date-desc",
      "date-asc",
      "title-asc",
      "title-desc",
    ]);
  });

  it("normalizes legacy name/title sort values", () => {
    expect(asMotoSort("name")).toBe("name-asc");
    expect(asBrandSort("name")).toBe("name-asc");
    expect(asArticleSort("title")).toBe("title-asc");
  });

  it("round-trips name-desc and title-asc in search params", () => {
    expect(
      serializeMotoCatalogQuery({ sort: "name-desc" }).sort,
    ).toBe("name-desc");
    expect(parseMotoCatalogSearchParams({ sort: "name" }).sort).toBe(
      "name-asc",
    );
    expect(
      serializeBrandCatalogQuery({ sort: "name-asc" }).sort,
    ).toBe("name-asc");
    expect(parseBrandCatalogSearchParams({ sort: "name-desc" }).sort).toBe(
      "name-desc",
    );
    expect(
      serializeArticleCatalogQuery({ sort: "title-asc" }).sort,
    ).toBe("title-asc");
    expect(parseArticleCatalogSearchParams({ sort: "title" }).sort).toBe(
      "title-asc",
    );
  });
});
