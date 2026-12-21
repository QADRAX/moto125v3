import { expect, it } from "vitest";
import type { Article } from "@moto125/domain-types";
import { buildCatalogLinks } from "./catalogLinks.js";

const moto = (id: string, type: string, cls: string) => ({
  moto125Id: id,
  motoType: { name: type, motoClass: { name: cls } },
});
const article = (slug: string, extra: Record<string, unknown>) =>
  ({ slug, visible: true, ...extra }) as unknown as Article;

it("links each moto to its own test before a shared one", () => {
  const test = { articleType: { name: "Pruebas" } };
  const links = buildCatalogLinks([
    article("comparativa", {
      ...test,
      relatedMotos: [moto("1", "t", "c"), moto("2", "t", "c")],
    }),
    article("prueba-1", { ...test, relatedMotos: [moto("1", "t", "c")] }),
    article("novedad", {
      articleType: { name: "Actualidad" },
      relatedMotos: [moto("3", "t", "c")],
    }),
    article("medida", {
      content: [{ __component: "article-content.prestaciones" }],
      relatedMotos: [moto("4", "t", "c")],
    }),
  ]);
  expect(links.tests).toEqual({
    "1": "prueba-1",
    "2": "comparativa",
    "4": "medida",
  });
});
