import { describe, expect, it } from "vitest";
import {
  parseArticleCatalogSearchParams,
  parseMotoCatalogSearchParams,
  serializeArticleCatalogQuery,
  serializeMotoCatalogQuery,
} from "./searchParams.js";

describe("article view in the URL", () => {
  it.each(["grid", "grid-2", "grid-3", "grid-4"])(
    "opens the grid for the old link view=%s",
    (view) => {
      const query = parseArticleCatalogSearchParams({ view });
      expect(query.view).toBe("grid");
      expect(serializeArticleCatalogQuery(query)).toEqual({});
    },
  );

  it("keeps the list and ignores unknown values", () => {
    const query = parseArticleCatalogSearchParams({ view: "list" });
    expect(serializeArticleCatalogQuery(query)).toEqual({ view: "list" });
    expect(parseArticleCatalogSearchParams({ view: "x" }).view).toBeUndefined();
  });

  it("drops the view from moto links", () => {
    expect(
      serializeMotoCatalogQuery(parseMotoCatalogSearchParams({ view: "list" })),
    ).toEqual({});
  });
});
