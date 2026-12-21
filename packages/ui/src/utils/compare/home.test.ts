import { describe, expect, it } from "vitest";
import type { Moto } from "@moto125/domain-types";
import { compareMotos } from "@moto125/ui-fixtures/compareMotos";
import { rankedMotos } from "@moto125/ui-fixtures/rankedMotos";
import {
  buildMotoRankings,
  buildTypeSummaries,
  compareFigureText,
  type CompareMoto,
} from "./index.js";

const ranking = (motos: CompareMoto[], metric = "speed") =>
  buildMotoRankings(motos).find((r) => r.metric === metric);
const speeds = (motos: CompareMoto[]) =>
  ranking(motos)?.entries.map(({ value }) => value);
const withTest = (
  moto: CompareMoto,
  test: Partial<NonNullable<CompareMoto["test"]>>,
): CompareMoto => ({ ...moto, test: { ...moto.test!, ...test } });

describe("buildMotoRankings", () => {
  it("takes up to the ten best, in the direction of each figure", () => {
    expect(speeds(rankedMotos)).toEqual([105, 104, 103, 102, 101, 100]);
    expect(
      ranking(rankedMotos, "weight")
        ?.entries.slice(0, 5)
        .map(({ value }) => value),
    ).toEqual([130, 131, 132, 133, 134]);
    const many = Array.from({ length: 12 }, (_, i) =>
      withTest({ ...rankedMotos[0]!, id: 9200 + i }, { maxSpeed: 90 + i }),
    );
    expect(speeds(many)).toHaveLength(10);
  });

  it("leaves out motos over the A1 licence and tests of several motos", () => {
    const [first, ...rest] = rankedMotos;
    const fast = withTest(first!, { maxSpeed: 143 });
    const big = { ...fast, specs: { ...fast.specs, displacement: 399 } };
    const strong = { ...fast, specs: { ...fast.specs, powerCv: 35 } };
    const shared = withTest(fast, { shared: true });
    for (const moto of [big, strong, shared])
      expect(speeds([moto, ...rest])).toEqual([105, 104, 103, 102, 101]);
  });

  it("has no ranking with fewer than five motos measured", () => {
    expect(buildMotoRankings(rankedMotos.slice(0, 4))).toEqual([]);
  });

  it("keeps electric motos apart", () => {
    const electric = rankedMotos.map((moto) => ({
      ...moto,
      powertrain: "electric" as const,
    }));
    expect(
      new Set(buildMotoRankings(electric).map(({ group }) => group)),
    ).toEqual(new Set(["electric"]));
  });

  it("gives the same place to the same figure", () => {
    const tied = rankedMotos.map((moto, i) =>
      i === 4 ? withTest(moto, { maxSpeed: 105 }) : moto,
    );
    expect(ranking(tied)?.entries.map(({ position }) => position)).toEqual([
      1, 1, 3, 4, 5, 6,
    ]);
  });
});

it("prints a measured figure with its unit", () => {
  expect(compareFigureText("consumption", 2.35)).toBe("2,35 l/100\u00a0km");
});

describe("buildTypeSummaries", () => {
  it("counts the models on sale and finds the cheapest", () => {
    const moto = (active: boolean, priece: number | null) =>
      ({ active, priece, motoType: { name: "Moto deportiva" } }) as Moto;
    const [summary] = buildTypeSummaries(compareMotos, [
      moto(true, 4000),
      moto(true, 3500),
      moto(true, null),
      moto(false, 1000),
    ]);
    expect(summary).toMatchObject({
      href: "/motos/moto/moto-deportiva",
      count: 3,
      minPrice: 3500,
    });
  });
});
