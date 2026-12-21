import { expect, it } from "vitest";
import { patchArticleQuery } from "./ArticleCatalogFilterBar.utils.js";

const brandOf = new Map([
  ["1", "yamaha"],
  ["2", "honda"],
]);

it("drops the motos of the brands left out", () => {
  expect(
    patchArticleQuery({ motos: ["1", "2"] }, { marcas: ["honda"] }, brandOf),
  ).toEqual({ marcas: ["honda"], motos: ["2"] });
});

it("keeps the motos when no brand is chosen", () => {
  expect(
    patchArticleQuery(
      { marcas: ["honda"], motos: ["2"] },
      { marcas: undefined },
      brandOf,
    ),
  ).toEqual({ marcas: undefined, motos: ["2"] });
});
