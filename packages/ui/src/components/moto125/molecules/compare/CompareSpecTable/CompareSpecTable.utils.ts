import { formatMessage } from "../../../../../messages/merge.js";
import type { UiMessages } from "../../../../../messages/types.js";
import {
  bestIndex,
  type CompareDirection,
} from "../../../../../utils/compare/rank.js";
import type {
  CompareBrake,
  CompareMoto,
  CompareSpecs,
} from "../../../../../utils/compare/types.js";
import type { SpecIconName } from "../../../../shared/atoms/icons/specIcon.constants.js";
import { fmtNum } from "../../moto/MotoFichaTecnicaBlock/MotoFichaTecnicaBlock.utils.js";
import type {
  CompareSpecCell,
  CompareSpecGroup,
} from "./CompareSpecTable.type.js";

type Labels = UiMessages["compare"]["specs"];
type Value = Pick<CompareSpecCell, "text" | "detail" | "tag">;

type RowRule = {
  key: keyof Labels;
  icon: SpecIconName;
  read: (specs: CompareSpecs, labels: Labels) => Value | undefined;
  /** Only for figures where more (or less) is clearly better. */
  rank?: {
    value: (specs: CompareSpecs) => number | undefined;
    direction: CompareDirection;
  };
  /** Powertrain that cannot have it. */
  absentIn?: CompareMoto["powertrain"];
};

const text = (value: string | undefined) =>
  value ? { text: value } : undefined;

const number = (value: number | undefined, unit: string, detail?: string) =>
  value ? { text: fmtNum(value, unit), detail } : undefined;

const atRpm = (rpm: number | undefined, labels: Labels) =>
  rpm ? formatMessage(labels.at, { rpm: fmtNum(rpm) }) : undefined;

const brake = (value: CompareBrake | undefined) =>
  value
    ? {
        text: value.diameter
          ? `${value.kind} ${fmtNum(value.diameter, "mm")}`
          : value.kind,
        tag: value.assist,
      }
    : undefined;

const GROUPS: { key: "engine" | "size" | "chassis"; rows: RowRule[] }[] = [
  {
    key: "engine",
    rows: [
      {
        key: "power",
        icon: "power",
        read: (s, l) =>
          number(
            s.powerCv,
            "CV",
            s.powerKw ? fmtNum(s.powerKw, "kW") : atRpm(s.powerRpm, l),
          ),
        rank: { value: (s) => s.powerCv, direction: "higher" },
      },
      {
        key: "torque",
        icon: "torque",
        read: (s, l) =>
          number(s.torque, "N·m", atRpm(s.torqueRpm, l)) ??
          number(s.electricTorque, "N·m", l.electricTorque),
        rank: { value: (s) => s.torque, direction: "higher" },
      },
      {
        key: "displacement",
        icon: "displacement",
        read: (s) => number(s.displacement, "cc"),
        absentIn: "electric",
      },
      { key: "gearbox", icon: "gearbox", read: (s) => text(s.gearbox) },
      {
        key: "cooling",
        icon: "cooling",
        read: (s) => text(s.cooling),
      },
    ],
  },
  {
    key: "size",
    rows: [
      {
        key: "seatHeight",
        icon: "seat",
        read: (s) => number(s.seatHeight, "mm"),
      },
      { key: "length", icon: "length", read: (s) => number(s.length, "mm") },
      {
        key: "wheelbase",
        icon: "wheelbase",
        read: (s) => number(s.wheelbase, "mm"),
      },
      {
        key: "tank",
        icon: "tank",
        read: (s) => number(s.tank, "L"),
        absentIn: "electric",
      },
      {
        key: "battery",
        icon: "battery",
        read: (s) => number(s.battery, "kWh"),
        absentIn: "combustion",
      },
    ],
  },
  {
    key: "chassis",
    rows: [
      { key: "frontBrake", icon: "brake", read: (s) => brake(s.frontBrake) },
      { key: "rearBrake", icon: "brake", read: (s) => brake(s.rearBrake) },
      { key: "fork", icon: "fork", read: (s) => text(s.fork) },
      { key: "frontTyre", icon: "tyre", read: (s) => text(s.frontTyre) },
      { key: "rearTyre", icon: "tyre", read: (s) => text(s.rearTyre) },
    ],
  },
];

/** Table content. Every row stays: missing data is said, not hidden. */
export function buildCompareSpecGroups(
  motos: readonly CompareMoto[],
  labels: Labels,
): CompareSpecGroup[] {
  return GROUPS.map(({ key, rows }) => ({
    key,
    title: labels[key],
    rows: rows.map((rule) => {
      const values = motos.map((moto) => rule.read(moto.specs, labels));
      const { rank } = rule;
      const best = rank
        ? bestIndex(
            motos.map((moto) => rank.value(moto.specs)),
            rank.direction,
          )
        : undefined;
      return {
        key: rule.key,
        icon: rule.icon,
        label: labels[rule.key],
        cells: values.map((value, i) => ({
          text:
            rule.absentIn === motos[i]!.powertrain
              ? labels.absent
              : labels.missing,
          ...value,
          known: value != null,
          best: best === i,
        })),
      };
    }),
  }));
}
