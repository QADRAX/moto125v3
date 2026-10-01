import { describe, expect, it } from "vitest";
import {
  buildArticleDetailTrail,
  buildArticlesByTypeTrail,
  buildArticlesIndexTrail,
} from "./articleBreadcrumbs.js";

describe("articleBreadcrumbs", () => {
  it("builds index trail", () => {
    expect(buildArticlesIndexTrail("Artículos")).toEqual([
      { label: "Artículos" },
    ]);
  });

  it("builds by-type trail", () => {
    expect(
      buildArticlesByTypeTrail({
        articlesLabel: "Artículos",
        typeLabel: "Pruebas",
      }),
    ).toEqual([
      { label: "Artículos", href: "/articulos" },
      { label: "Pruebas" },
    ]);
  });

  it("builds detail trail Artículos / tipo / título", () => {
    expect(
      buildArticleDetailTrail({
        articlesLabel: "Artículos",
        typeLabel: "Pruebas",
        articleLabel: "Honda PCX 125",
      }),
    ).toEqual([
      { label: "Artículos", href: "/articulos" },
      { label: "Pruebas", href: "/articulos/tipo/pruebas" },
      { label: "Honda PCX 125" },
    ]);
  });

  it("omits tipo when missing", () => {
    expect(
      buildArticleDetailTrail({
        articlesLabel: "Artículos",
        articleLabel: "Sin tipo",
      }),
    ).toEqual([
      { label: "Artículos", href: "/articulos" },
      { label: "Sin tipo" },
    ]);
  });
});
