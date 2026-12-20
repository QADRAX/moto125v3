import { formatMessage } from "../../../../../messages/merge.js";
import { compareMotoName } from "../../../../../utils/compare/catalog.js";
import type { UiMessages } from "../../../../../messages/types.js";
import {
  bestIndex,
  type CompareDirection,
} from "../../../../../utils/compare/rank.js";
import type {
  CompareMoto,
  CompareRoadTest,
} from "../../../../../utils/compare/types.js";
import type { SpecIconName } from "../../../../shared/atoms/icons/specIcon.constants.js";
import type { CompareMeasureProps } from "../../../molecules/compare/CompareMeasure/CompareMeasure.type.js";
import { fmtNum } from "../../../molecules/moto/MotoFichaTecnicaBlock/MotoFichaTecnicaBlock.utils.js";

type Labels = UiMessages["compare"];

const MEASURES: {
  key: "speed" | "weight" | "range" | "consumption";
  icon: SpecIconName;
  unit: string;
  direction: CompareDirection;
  value: (test: CompareRoadTest) => number | undefined;
  /** Same figure of electric motos, in a unit of its own. */
  electric?: {
    unit: string;
    value: (test: CompareRoadTest) => number | undefined;
  };
  /** Riding mode of the figure, electric motos. */
  mode?: (test: CompareRoadTest) => string | undefined;
}[] = [
  {
    key: "speed",
    icon: "speed",
    unit: "km/h",
    direction: "higher",
    value: (t) => t.maxSpeed,
  },
  {
    key: "weight",
    icon: "weight",
    unit: "kg",
    direction: "lower",
    value: (t) => t.weight,
  },
  {
    key: "range",
    icon: "range",
    unit: "km",
    direction: "higher",
    value: (t) => t.range,
    mode: (t) => t.rangeMode,
  },
  {
    key: "consumption",
    icon: "consumption",
    unit: "l/100 km",
    direction: "lower",
    value: (t) => t.consumption,
    electric: { unit: "kWh/100 km", value: (t) => t.consumptionKwh },
    mode: (t) => t.consumptionMode,
  },
];

/** Figures of our tests, also those nobody has. */
export function buildRoadMeasures(
  motos: readonly CompareMoto[],
  labels: Labels,
): (CompareMeasureProps & { key: string })[] {
  return MEASURES.map(
    ({ key, icon, unit, direction, value, electric, mode }) => {
      const own = motos.map(({ powertrain }) =>
        powertrain === "electric" && electric ? electric : { unit, value },
      );
      const values = motos.map((m, i) => m.test && own[i]!.value(m.test));
      return {
        key,
        icon,
        title: labels.road[key],
        rows: motos.map((moto, i) => {
          const { unit } = own[i]!;
          // Litres and kWh do not compete with each other.
          const rivals = values.map((v, j) =>
            own[j]!.unit === unit ? v : undefined,
          );
          const cost =
            key === "consumption" ? moto.test?.consumptionCost : undefined;
          return {
            id: moto.id,
            name: compareMotoName(moto),
            note: mode && electricNote(moto, mode, labels),
            unit,
            value: values[i],
            best: bestIndex(rivals, direction) === i,
            fallback: cost ? fmtNum(cost, "€/100 km") : labels.notMeasured,
          };
        }),
      };
    },
  );
}

/** "Eléctrica · modo Eco": its figures depend on the riding mode. */
function electricNote(
  { powertrain, test }: CompareMoto,
  modeOf: (test: CompareRoadTest) => string | undefined,
  labels: Labels,
): string | undefined {
  if (powertrain !== "electric") return undefined;
  const mode = test && modeOf(test);
  return [
    labels.powertrain.electric,
    mode && formatMessage(labels.road.mode, { mode }),
  ]
    .filter(Boolean)
    .join(" · ");
}
