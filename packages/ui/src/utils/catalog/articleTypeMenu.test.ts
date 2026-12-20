import { describe, expect, it } from "vitest";
import {
  ARTICLE_TYPE_SCOPE_ALL,
  articleTypePath,
  buildArticleTypeMenuOptions,
  parseArticleCatalogSearchParams,
  serializeArticleCatalogQuery,
} from "./index.js";
import { buildPrimaryNav } from "../../moto125/nav/navModel.js";

describe("article type scope", () => {
  it("maps all / slug to paths", () => {
    expect(articleTypePath(ARTICLE_TYPE_SCOPE_ALL)).toBe("/articulos");
    expect(articleTypePath("pruebas")).toBe("/articulos/tipo/pruebas");
  });

  it("builds menu options with an all entry first", () => {
    const options = buildArticleTypeMenuOptions({
      types: [
        { value: "pruebas", label: "Pruebas" },
        { value: "actualidad", label: "Actualidad" },
      ],
      allLabel: "Todos los artículos",
    });
    expect(options[0]).toEqual({
      value: "all",
      label: "Todos los artículos",
    });
    expect(options).toHaveLength(3);
  });

  it("does not serialize or parse tipo query params", () => {
    expect(
      serializeArticleCatalogQuery({
        tipos: ["pruebas"],
        marcas: ["honda"],
      }),
    ).toEqual({ marca: "honda" });
    expect(parseArticleCatalogSearchParams({ tipo: "pruebas" }).tipos).toBeUndefined();
  });
});

describe("buildPrimaryNav", () => {
  it("returns flat Comparador / Motos / Marcas / Artículos links", () => {
    const nav = buildPrimaryNav();
    expect(nav.map((i) => i.key)).toEqual([
      "comparador",
      "motos",
      "marcas",
      "articulos",
    ]);
    expect(nav.every((i) => "href" in i && i.href)).toBe(true);
    expect(nav.every((i) => !("children" in i && i.children))).toBe(true);
  });
});
