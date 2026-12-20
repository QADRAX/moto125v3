import { describe, expect, it } from "vitest";
import type { Article, Moto } from "@moto125/domain-types";
import { compareMotos } from "@moto125/ui-fixtures/compareMotos";
import {
  areRivals,
  bestIndex,
  buildCompareMotos,
  closestRivals,
  compareCanonicalHref,
  compareFit,
  compareHref,
  compareTypeLabel,
  compareWins,
  filterCompareMotos,
  fitDrawingWidth,
  parseCompareIds,
  COMPARE_RACES,
  compareRaces,
  raceCurve,
  raceResult,
  measureDrawing,
  measureLogo,
  rivalPairs,
  sortByShowcase,
  sortCompareCandidates,
} from "./index.js";
import {
  normalizeBrake,
  normalizeCooling,
  normalizeFork,
  normalizeGearbox,
  parseMeasure,
  parseMode,
  parsePassingSpeed,
} from "./parse.js";

const [sport, naked, electric] = compareMotos;

describe("parseMeasure", () => {
  it("reads Spanish decimals and thousands", () => {
    expect(parseMeasure("19,39 s", "s")).toBe(19.39);
    expect(parseMeasure("1.234 km", "km")).toBe(1234);
    expect(parseMeasure("2.35 l/100km", "l")).toBe(2.35);
    expect(parsePassingSpeed("19,39 s (104,1 km/h)")).toBe(104.1);
    expect(parseMeasure("47,0/57,6/76,7 km/h Modos 1/2/3", "km/h")).toBe(76.7);
    expect(parseMeasure("0,70 € /100 km Modo 2", "euro")).toBe(0.7);
    expect(parsePassingSpeed("26,20 s (524 m)")).toBeUndefined();
  });

  it("rejects another unit, text and zero", () => {
    expect(parseMeasure("110 km/h", "km")).toBeUndefined();
    expect(parseMeasure("3,1 kWh/100km", "l")).toBeUndefined();
    expect(parseMeasure("No medido", "s")).toBeUndefined();
    expect(parseMeasure("0 kg", "kg")).toBeUndefined();
    expect(parseMeasure(null, "kg")).toBeUndefined();
  });
});

describe("parseMode", () => {
  it("reads the riding mode however it is written", () => {
    expect(parseMode("74 km Modo 1")).toBe("1");
    expect(parseMode("57 km (Road)")).toBe("Road");
    expect(parseMode("34 km (modo Go)")).toBe("Go");
    expect(parseMode("7,42 kWh (1,14 €)/100 km Modo 2")).toBe("2");
    expect(parseMode("84 km (**)")).toBeUndefined();
  });
});

describe("normalizers", () => {
  it("shortens CMS texts", () => {
    expect(normalizeCooling("Refrigeración liquida")).toBe("Líquida");
    expect(normalizeGearbox("Cadena, cambio manual de 6 velocidades")).toBe(
      "6 marchas",
    );
    expect(normalizeGearbox("Variador CVT")).toBe("Automática");
    expect(normalizeBrake("Disco pinza radial + ABS", 300)).toEqual({
      kind: "Disco",
      diameter: 300,
      assist: "ABS",
    });
  });

  it("does not guess what the CMS does not say", () => {
    expect(normalizeFork("Horquilla invertida 41 mm")).toBe("Invertida");
    expect(normalizeFork("Horquilla hidráulica de 41 mm")).toBe(
      "Hidráulica de 41 mm",
    );
    expect(normalizeFork("Horquillas")).toBeUndefined();
    expect(normalizeBrake("Hidráulico")).toBeUndefined();
  });
});

describe("buildCompareMotos", () => {
  const image = { url: "https://media.test/a.jpg", formats: null };
  const base = {
    documentId: "a",
    moto125Id: "1",
    modelName: "Uno",
    active: true,
    engineType: "combustión",
    company: { documentId: "c", name: "Marca" },
    images: [image],
    fichaTecnica: { seatHeight: 0, combustionEngine: { horsePower: 15 } },
  } as unknown as Moto;
  const article = (slug: string, related: string[], prestaciones: object) =>
    ({
      slug,
      visible: true,
      relatedMotos: related.map((documentId) => ({ documentId })),
      content: [
        { id: 1, __component: "article-content.prestaciones", prestaciones },
      ],
    }) as unknown as Article;

  it("keeps on-sale motos with a photo and either power or a test", () => {
    const motos = [
      base,
      { ...base, moto125Id: "2", active: false },
      { ...base, moto125Id: "3", images: [] },
      { ...base, moto125Id: "4", documentId: "d", fichaTecnica: null },
      { ...base, moto125Id: "5", documentId: "e", fichaTecnica: null },
    ];
    const built = buildCompareMotos({
      motos,
      articles: [article("prueba", ["e"], { maxSpeed: "110 km/h" })],
    });
    expect(built.map((m) => m.id)).toEqual(["1", "5"]);
    expect(built[0]!.specs.seatHeight).toBeUndefined();
  });

  it("prefers the test that covers fewest motos and reads old keys", () => {
    const [moto] = buildCompareMotos({
      motos: [base],
      articles: [
        article("comparativa", ["a", "b"], { maxSpeed: "100 km/h" }),
        article("prueba", ["a"], { "Velocidad máxima": "112,5 km/h" }),
      ],
    });
    expect(moto!.test).toMatchObject({
      slug: "prueba",
      shared: false,
      maxSpeed: 112.5,
    });
  });

  it("drops a time to 100 km/h that the passing speeds deny", () => {
    const build = (acc100kmh: string) =>
      buildCompareMotos({
        motos: [base],
        articles: [
          article("prueba", ["a"], {
            acc400m: "19,39 s (104,1 km/h)",
            acc100kmh,
          }),
        ],
      })[0]!.test!;
    expect(build("39,06 s (322 m)").acc100kmh).toBeUndefined();
    expect(build("17,20 s (322 m)")).toMatchObject({
      acc400: 19.39,
      speed400: 104.1,
      acc100kmh: 17.2,
    });
  });

  it("converts electric power and drops an Ah battery figure", () => {
    const [moto] = buildCompareMotos({
      motos: [
        {
          ...base,
          engineType: "eléctrico",
          fichaTecnica: {
            electricEngine: { powerKW: 7.355, batteryCapacity: 45 },
          },
        } as Moto,
      ],
    });
    expect(moto).toMatchObject({ powertrain: "electric" });
    expect(moto!.specs).toMatchObject({ powerCv: 10, powerKw: 7.36 });
    expect(moto!.specs.battery).toBeUndefined();
  });
});

describe("bestIndex and compareWins", () => {
  it("gives a single winner, and none when the best is shared", () => {
    expect(bestIndex([147.4, 136.5, 134.2, 147.5], "lower")).toBe(2);
    expect(bestIndex([11, 15, 15], "higher")).toBeUndefined();
    expect(bestIndex([100, undefined], "lower")).toBeUndefined();
  });

  it("claims nothing when a moto has no figure", () => {
    const [wins] = compareWins([sport!, electric!]);
    expect(wins).toContain("price");
    expect(wins).not.toContain("consumption");
  });
});

describe("race", () => {
  const m400 = COMPARE_RACES.find((race) => race.key === "m400")!;
  const kmh100 = COMPARE_RACES.find((race) => race.key === "kmh100")!;

  it("goes through the measured points without going backwards", () => {
    const at = raceCurve(
      {
        slug: "a",
        shared: false,
        acc50: 5,
        acc100: 8,
        acc400: 20,
      },
      m400,
    )!;
    for (const [time, metres] of [
      [0, 0],
      [5, 50],
      [8, 100],
      [20, 400],
      [99, 400],
    ])
      expect(at(time!).progress).toBeCloseTo(metres!);
    let before = 0;
    for (let t = 0; t <= 20; t += 0.25) {
      expect(at(t).progress).toBeGreaterThanOrEqual(before);
      before = at(t).progress;
    }
  });

  it("ignores impossible partial times", () => {
    const test = { slug: "a", shared: false, acc50: 30, acc400: 20 };
    const at = raceCurve(test, m400)!;
    expect(at(20).progress).toBe(400);
    expect(at(10).progress).toBeLessThan(200);
    expect(raceCurve({ ...test, acc400: undefined }, m400)).toBeNull();
  });

  it("runs to a speed through the passing speeds", () => {
    const at = raceCurve(sport!.test, kmh100)!;
    expect(at(4.6).progress).toBeCloseTo(60);
    expect(at(7.2).progress).toBeCloseTo(74);
    expect(at(15.4).progress).toBe(100);
  });

  it("meets every measured time and speed, always gaining speed", () => {
    // A quick starter that runs out of breath.
    const test = {
      slug: "a",
      shared: false,
      maxSpeed: 105.8,
      acc50: 4.68,
      speed50: 55.7,
      acc100: 7.55,
      speed100: 68.7,
      acc400: 20.42,
      speed400: 93.7,
      acc1000: 42.29,
      speed1000: 101.5,
      acc100kmh: 36.3,
    };
    const at = raceCurve(test, COMPARE_RACES[3])!;
    for (const [time, metres, speed] of [
      [4.68, 50, 55.7],
      [7.55, 100, 68.7],
      [20.42, 400, 93.7],
      [42.29, 1000, 101.5],
    ]) {
      expect(at(time!).progress).toBeCloseTo(metres!);
      expect(at(time!).speed).toBeCloseTo(speed!);
    }
    expect(at(36.3).speed).toBeCloseTo(100);
    let before = 0;
    for (let t = 0; t <= 42; t += 0.1) {
      // The time to 100 km/h may bend it by a hair.
      expect(at(t).speed).toBeGreaterThan(before - 0.1);
      before = at(t).speed;
      // Speed is what moves the moto.
      const moved = (at(t + 0.01).progress - at(t).progress) / 0.01;
      expect(Math.abs(moved * 3.6 - at(t).speed)).toBeLessThan(0.8);
    }
  });

  it("offers every race, measured or not", () => {
    const races = compareRaces([{ ...sport!, test: undefined }]);
    expect(races).toHaveLength(COMPARE_RACES.length);
    expect(races.every(({ finish }) => finish === undefined)).toBe(true);
  });

  it("gives winner, gaps and unmeasured lanes", () => {
    const result = raceResult(
      [sport!, naked!, { ...electric!, test: undefined }],
      m400,
    );
    expect(result.winners).toEqual([0]);
    expect(result.runnerUp).toBe(1);
    expect(result.gaps[0]).toBe(0);
    expect(result.gaps[1]).toBeGreaterThan(0);
    expect(result.gaps[2]).toBeUndefined();
    expect(raceResult([sport!], m400)).toMatchObject({
      finish: 18.9,
      winners: [],
    });
  });
});

describe("compareFit", () => {
  it("says how the feet reach the ground", () => {
    const width = fitDrawingWidth([naked!]);
    const level = (cm: number) => compareFit(naked!, cm, width)?.level;
    expect(level(190)).toBe("flat");
    expect(level(165)).toBe("just");
    expect(level(150)).toBe("tiptoe");
    expect(compareFit({ ...naked!, specs: {} }, 170, width)).toBeNull();
  });

  it("tells how much is missing, also beyond tiptoes", () => {
    const at = (seatHeight: number, cm: number) =>
      compareFit({ ...naked!, specs: { seatHeight } }, cm, 0);
    expect(at(790, 140)).toMatchObject({ level: "notReached", missingCm: 10 });
    expect(at(820, 140)).toMatchObject({ level: "notReached", missingCm: 13 });
    expect(at(820, 150)).toMatchObject({ level: "tiptoe", missingCm: 9 });
    expect(at(820, 160)?.missingCm).toBeUndefined();
  });

  it("sizes a moto without length by its seat and drawing", () => {
    const moto = { ...naked!, specs: { seatHeight: 780 } };
    const figure = compareFit(moto, 170, fitDrawingWidth([moto]))!.figure!;
    // Seat at 780 mm, 65 % up a drawing of 940 × 600.
    expect(figure.moto.width).toBe(1880);
    expect(figure.moto.height).toBeCloseTo(1200);
  });

  it("still answers when the drawing could not be measured", () => {
    const type = { ...naked!.type!, drawing: undefined };
    const fit = compareFit({ ...naked!, type }, 190, 2400)!;
    expect(fit.level).toBe("flat");
    expect(fit.figure).toBeUndefined();
  });
});

describe("measureDrawing", () => {
  /** RGBA of "#" ink, "w" white paper and "." nothing. */
  const pixels = (rows: string[]) =>
    rows.flatMap((row) =>
      [...row].flatMap((c) => {
        const tone = c === "w" ? 255 : 0;
        return [tone, tone, tone, c === "." ? 0 : 255];
      }),
    );

  it("finds the bounds and the seat height", () => {
    const rows = [
      "............",
      "........##..",
      ".##########.",
      ".##########.",
      ".#........#.",
      "............",
    ];
    expect(measureDrawing(pixels(rows), 12, 6)).toEqual({
      size: [12, 6],
      crop: [1, 1, 10, 4],
      seat: 0.75,
    });
  });

  it("rejects empty and opaque images", () => {
    expect(measureDrawing(pixels(["..", ".."]), 2, 2)).toBeNull();
    expect(measureDrawing(pixels(["##", "##"]), 2, 2)).toBeNull();
  });

  it("finds a logo on transparent or white paper", () => {
    const box = { size: [4, 3], crop: [1, 1, 2, 1] };
    expect(measureLogo(pixels(["....", ".##.", "...."]), 4, 3)).toEqual(box);
    expect(measureLogo(pixels(["wwww", "w##w", "wwww"]), 4, 3)).toEqual(box);
    expect(measureLogo(pixels(["ww", "ww"]), 2, 2)).toBeNull();
  });
});

describe("picker helpers", () => {
  it("builds and reads urls", () => {
    expect(compareHref()).toBe("/comparador");
    expect(compareHref(["1", "2"])).toBe("/comparador/1-2");
    expect(compareCanonicalHref(["2", "1"])).toBe("/comparador/1-2");
    expect(parseCompareIds("1-2-1-3-4-5")).toEqual(["1", "2", "3", "4"]);
    expect(parseCompareIds("1-<x>--2")).toEqual(["1", "2"]);
  });

  it("pairs only tested motos of the same type", () => {
    const rival = { ...sport!, id: "rival" };
    const untested = { ...sport!, id: "untested", test: undefined };
    const other = {
      ...sport!,
      id: "other",
      type: { ...sport!.type!, slug: "other" },
    };
    const untyped = { ...sport!, id: "untyped", type: undefined };
    expect(
      rivalPairs([sport!, rival, untested, other, untyped, untyped]),
    ).toEqual([[sport, rival]]);
    expect(areRivals([sport!])).toBe(false);
    expect(areRivals([sport!, rival, rival])).toBe(false);
  });

  it("offers the closest motos of the same type, tested first", () => {
    const like = (id: string, over = {}) => ({ ...sport!, id, ...over });
    const all = [
      sport!,
      like("untested", { test: undefined }),
      like("far", { price: sport!.price! + 2000 }),
      like("near", { price: sport!.price! + 100 }),
      like("other", { type: { ...sport!.type!, slug: "other" } }),
    ];
    const ids = (limit: number) =>
      closestRivals(sport!, all, limit).map(({ id }) => id);
    expect(ids(9)).toEqual(["near", "far", "untested"]);
    expect(ids(1)).toEqual(["near"]);
    const untyped = like("x", { type: undefined });
    expect(closestRivals(untyped, [...all, untyped], 9)).toEqual([]);
  });

  it("searches across categories and ignores accents", () => {
    const find = (query: string) =>
      filterCompareMotos(compareMotos, { query, category: "Scooter" });
    expect(find("sérac 125").map((m) => m.id)).toEqual([sport!.id]);
    expect(find("").every((m) => m.type?.category === "Scooter")).toBe(true);
  });

  it("puts tested motos first", () => {
    const untested = { ...naked!, id: "x", test: undefined };
    const [first] = sortCompareCandidates([untested, naked!], sport);
    expect(first!.id).toBe(naked!.id);
  });

  it("puts recent motos with test, price and full specs first", () => {
    const full = {
      powerCv: 15,
      seatHeight: 800,
      length: 2000,
      wheelbase: 1350,
      frontBrake: { kind: "Disco" as const },
      rearBrake: { kind: "Disco" as const },
      fork: "Invertida",
      frontTyre: "110/70",
      rearTyre: "140/70",
      displacement: 125,
      torque: 11,
      gearbox: "6",
      cooling: "Líquida",
      tank: 12,
    };
    const moto = (id: string, date: string, over = {}) => ({
      ...sport!,
      id,
      price: 3000,
      powertrain: "combustion" as const,
      specs: full,
      test: { ...sport!.test!, date },
      ...over,
    });
    const sorted = sortByShowcase([
      moto("gaps", "2026-03-01", { specs: { ...full, fork: undefined } }),
      moto("old", "2024-01-01"),
      moto("no price", "2026-04-01", { price: undefined }),
      moto("last", "2026-01-01"),
      moto("untested", "", { test: undefined, price: undefined }),
    ]);
    expect(sorted.map(({ id }) => id)).toEqual([
      "last",
      "old",
      "no price",
      "gaps",
      "untested",
    ]);
  });

  it("shortens type names", () => {
    expect(
      compareTypeLabel({
        slug: "x",
        name: "Scooter polivalente/compacto",
        category: "Scooter",
      }),
    ).toBe("Polivalente");
  });
});
