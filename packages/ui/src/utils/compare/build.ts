import type {
  Article,
  Company,
  Moto,
  MotoType,
  PrestacionesContentBlock,
} from "@moto125/domain-types";
import { catalogSlug } from "../catalog/normalize.js";
import { hydrateMotoCatalogImages } from "../catalog/catalogIcons.js";
import { mediaUrl } from "../mediaUrl.js";
import {
  normalizeBrake,
  normalizeCooling,
  normalizeFork,
  normalizeGearbox,
  parseMeasure,
  parseMode,
  parsePassingSpeed,
  positive,
} from "./parse.js";
import type { CompareMoto, CompareRoadTest, CompareSpecs } from "./types.js";

const KW_PER_CV = 0.7355;
/** Above this, the "kWh" typed in the CMS is an Ah figure. */
const MAX_BATTERY_KWH = 20;

/**
 * Drops a time to 100 km/h that the passing speeds of the same test deny
 * (a typo in the CMS), so that it does not decide a race.
 */
function withCoherentSpeed(test: CompareRoadTest): CompareRoadTest {
  const { acc100kmh } = test;
  if (!acc100kmh) return test;
  const denied = [
    [test.acc50, test.speed50],
    [test.acc100, test.speed100],
    [test.acc400, test.speed400],
    [test.acc1000, test.speed1000],
  ].some(
    ([time, speed]) =>
      time &&
      speed &&
      (time < acc100kmh ? speed > 101 : time > acc100kmh && speed < 99),
  );
  return denied ? { ...test, acc100kmh: undefined } : test;
}

function roadTestOf(article: Article): CompareRoadTest | undefined {
  const block = article.content?.find(
    (b): b is PrestacionesContentBlock =>
      b.__component === "article-content.prestaciones",
  );
  if (!block?.prestaciones) return undefined;
  // Old articles use the printed label as key.
  const data = block.prestaciones as Record<string, string | undefined>;
  const read = (...keys: string[]) => keys.map((k) => data[k]).find(Boolean);
  const consumption = read("consumo", "Consumo");
  const range = read("autonomia", "Autonomía", "Autonomia");
  const at50 = read("acc50m", "Aceleración 0-50 m");
  const at100 = read("acc100m", "Aceleración 0-100 m");
  const at400 = read("acc400m", "Aceleración 0-400 m");
  const at1000 = read("acc1000m", "Aceleración 0-1.000 m");
  return withCoherentSpeed({
    slug: article.slug,
    date: article.publicationDate ?? undefined,
    shared: (article.relatedMotos?.length ?? 0) > 1,
    maxSpeed: parseMeasure(
      read("maxSpeed", "Velocidad máxima", "Velocidad máxima real"),
      "km/h",
    ),
    acc50: parseMeasure(at50, "s"),
    acc100: parseMeasure(at100, "s"),
    acc400: parseMeasure(at400, "s"),
    acc1000: parseMeasure(at1000, "s"),
    speed50: parsePassingSpeed(at50),
    speed100: parsePassingSpeed(at100),
    speed400: parsePassingSpeed(at400),
    speed1000: parsePassingSpeed(at1000),
    acc100kmh: parseMeasure(read("acc100kmh", "Aceleración 0-100 km/h"), "s"),
    consumption: parseMeasure(consumption, "l"),
    consumptionKwh: parseMeasure(consumption, "kwh"),
    consumptionCost: parseMeasure(consumption, "euro"),
    consumptionMode: parseMode(consumption),
    range: parseMeasure(range, "km"),
    rangeMode: parseMode(range),
    weight: parseMeasure(read("pesoTotal", "Peso total lleno"), "kg"),
  });
}

/** Road test per moto; with several, the one that covers fewest motos. */
function indexRoadTests(
  articles: readonly Article[],
): Map<string, CompareRoadTest> {
  const found = new Map<string, { test: CompareRoadTest; motos: number }>();
  for (const article of articles) {
    if (article.visible === false) continue;
    const test = roadTestOf(article);
    if (!test) continue;
    const motos = article.relatedMotos?.length ?? 0;
    for (const moto of article.relatedMotos ?? []) {
      const known = found.get(moto.documentId);
      if (!known || motos < known.motos)
        found.set(moto.documentId, { test, motos });
    }
  }
  return new Map([...found].map(([id, { test }]) => [id, test]));
}

function specsOf(moto: Moto): CompareSpecs {
  const ficha = moto.fichaTecnica ?? {};
  const fuel = ficha.combustionEngine ?? {};
  const electric = ficha.electricEngine ?? {};
  const isElectric = moto.engineType === "eléctrico";
  const battery = positive(electric.batteryCapacity);
  return {
    powerCv: isElectric
      ? positive((electric.powerKW ?? 0) / KW_PER_CV)
      : positive(fuel.horsePower),
    powerKw: isElectric ? positive(electric.powerKW) : undefined,
    powerRpm: isElectric ? undefined : positive(fuel.powerRPM),
    torque: isElectric ? undefined : positive(fuel.maxTorqueNP),
    torqueRpm: isElectric ? undefined : positive(fuel.maxTorqueRPM),
    electricTorque: isElectric ? positive(electric.torque) : undefined,
    displacement: isElectric ? undefined : positive(fuel.engineDisplacement),
    gearbox: isElectric ? undefined : normalizeGearbox(fuel.gearboxName),
    cooling: isElectric ? undefined : normalizeCooling(fuel.refrigerationName),
    seatHeight: positive(ficha.seatHeight),
    length: positive(ficha.longitude),
    wheelbase: positive(ficha.wheelbase),
    tank: isElectric ? undefined : positive(ficha.depositCapacity),
    battery: battery && battery < MAX_BATTERY_KWH ? battery : undefined,
    frontBrake: normalizeBrake(
      ficha.frontBreakTypeName,
      ficha.frontBreakDiameter,
    ),
    rearBrake: normalizeBrake(ficha.rearBreakTypeName, ficha.rearBreakDiameter),
    fork: normalizeFork(ficha.frontSuspensionTypeName),
    frontTyre: ficha.frontWheelBallon?.trim() || undefined,
    rearTyre: ficha.rearWheelBallon?.trim() || undefined,
  };
}

export type BuildCompareMotosInput = {
  motos?: readonly Moto[] | null;
  articles?: readonly Article[] | null;
  companies?: readonly Company[] | null;
  motoTypes?: readonly MotoType[] | null;
  /** URL of the photo without background; defaults to the catalog photo. */
  cutoutUrl?: (moto: Moto) => string;
};

/**
 * Motos the comparator can offer: on sale, with a photo, and with a usable
 * power figure or a road test.
 */
export function buildCompareMotos({
  motos,
  articles,
  companies,
  motoTypes,
  cutoutUrl,
}: BuildCompareMotosInput): CompareMoto[] {
  const tests = indexRoadTests(articles ?? []);
  const active = (motos ?? []).filter((m) => m.active && m.company);
  return hydrateMotoCatalogImages(active, { companies, motoTypes }).flatMap(
    (moto): CompareMoto[] => {
      const image = moto.images?.[0];
      const photo =
        mediaUrl(image?.formats?.small?.url) ?? mediaUrl(image?.url);
      const specs = specsOf(moto);
      const test = tests.get(moto.documentId);
      if (!photo || (!specs.powerCv && !test)) return [];
      const type = moto.motoType;
      return [
        {
          id: moto.moto125Id,
          brand: moto.company!.name,
          brandLogo: mediaUrl(moto.company!.image?.url) ?? undefined,
          name: moto.modelName,
          type: type?.name
            ? {
                slug: catalogSlug(type.name),
                name: type.name,
                category: type.motoClass?.name ?? type.name,
                iconUrl: mediaUrl(type.image?.url) ?? undefined,
              }
            : undefined,
          powertrain:
            moto.engineType === "eléctrico"
              ? "electric"
              : moto.engineType === "hibrido"
                ? "hybrid"
                : "combustion",
          price: positive(moto.priece),
          photo,
          cutout: cutoutUrl?.(moto) ?? mediaUrl(image?.url) ?? photo,
          specs,
          test,
        },
      ];
    },
  );
}
