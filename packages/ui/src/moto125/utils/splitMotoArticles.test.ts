import { describe, expect, it } from "vitest";
import type { Article } from "@moto125/domain-types";
import { splitMotoArticles } from "./splitMotoArticles.js";

const article = (title: string, type: string) =>
  ({ title, articleType: { name: type } }) as Article;

describe("splitMotoArticles", () => {
  it("puts tests of the moto before news and apart from mentions", () => {
    const { about, mentions } = splitMotoArticles(
      [
        article("Las 125 cc más vendidas: Superventas 2024", "Actualidad"),
        article("Novedades 2021 - Honda CB125F", "Actualidad"),
        article("Honda CB125F 2021 - Mechero con ruedas", "Pruebas"),
      ],
      { modelName: "CB125F" },
    );
    expect(about.map((a) => a.title)).toEqual([
      "Honda CB125F 2021 - Mechero con ruedas",
      "Novedades 2021 - Honda CB125F",
    ]);
    expect(mentions).toHaveLength(1);
  });

  it("matches a model written without its 125", () => {
    const { about } = splitMotoArticles(
      [article("Honda Monkey 2022: ya en marcha", "Actualidad")],
      { modelName: "Monkey 125" },
    );
    expect(about).toHaveLength(1);
  });

  it("does not confuse similar or very short names", () => {
    const titles = [
      article("Honda CB125R 2024 - Al día", "Pruebas"),
      article("Un shopping de motos", "Actualidad"),
    ];
    expect(splitMotoArticles(titles, { modelName: "CB125F" }).about).toEqual(
      [],
    );
    expect(splitMotoArticles(titles, { modelName: "SH" }).about).toEqual([]);
  });
});
