import type {
  CombustionEngineSpec,
  ElectricEngineSpec,
  MotoFichaTecnica,
} from "@moto125/domain-types";
import type { SpecTableRow } from "../SpecTableSection/SpecTableSection.type.js";

/** Localized number with optional unit; `-` for empty / zero / NaN. */
export function fmtNum(value: unknown, unit?: string): string {
  if (value === null || value === undefined || value === "") return "-";
  const num = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(num) || num === 0) return "-";
  const n = new Intl.NumberFormat("es-ES", {
    maximumFractionDigits: 2,
  }).format(num);
  return unit ? `${n} ${unit}` : n;
}

/** Trimmed text; `-` when empty. */
export function fmtText(value: unknown): string {
  const s = String(value ?? "").trim();
  return s ? s : "-";
}

/** Non-zero count as text, otherwise `noData`. */
function fmtCount(value: number | null | undefined, noData: string): string {
  return value != null && value !== 0 ? String(value) : noData;
}

/** `base @ rpm`, or `noData` when the base value is missing. */
function fmtAtRpm(
  value: number | null | undefined,
  unit: string,
  rpm: number | null | undefined,
  noData: string,
): string {
  if (!value) return noData;
  const atRpm = rpm ? ` @ ${fmtNum(rpm, "rpm")}` : "";
  return `${fmtNum(value, unit)}${atRpm}`;
}

/** True when the ficha has no meaningful value at all. */
export function isFichaEmpty(
  ficha: MotoFichaTecnica | null | undefined,
): boolean {
  return (
    !ficha ||
    Object.values(ficha).every(
      (v) =>
        v == null ||
        v === "" ||
        (Array.isArray(v) && v.length === 0) ||
        (typeof v === "object" &&
          v &&
          Object.values(v).every((x) => x == null || x === "" || x === 0)),
    )
  );
}

export function dimensionRows(
  f: MotoFichaTecnica,
  noData: string,
): SpecTableRow[] {
  const pct = (v: number | null | undefined) =>
    v != null && v !== 0 ? `${v} %` : noData;
  return [
    { label: "Peso total", value: fmtNum(f.totalWeight, "kg") },
    { label: "Altura del asiento", value: fmtNum(f.seatHeight, "mm") },
    { label: "Capacidad del depósito", value: fmtNum(f.depositCapacity, "L") },
    { label: "Longitud", value: fmtNum(f.longitude, "mm") },
    { label: "Ancho", value: fmtNum(f.width, "mm") },
    { label: "Alto", value: fmtNum(f.height, "mm") },
    { label: "Distancia entre ejes", value: fmtNum(f.wheelbase, "mm") },
    { label: "Reparto tren delantero", value: pct(f.frontTrainDistribution) },
    { label: "Reparto tren trasero", value: pct(f.rearTrainDistribution) },
  ];
}

export function wheelRows(f: MotoFichaTecnica): SpecTableRow[] {
  return [
    { label: "Freno delantero", value: fmtText(f.frontBreakTypeName) },
    {
      label: "Diámetro freno delantero",
      value: fmtNum(f.frontBreakDiameter, "mm"),
    },
    { label: "Freno trasero", value: fmtText(f.rearBreakTypeName) },
    {
      label: "Diámetro freno trasero",
      value: fmtNum(f.rearBreakDiameter, "mm"),
    },
    { label: "Neumático delantero", value: fmtText(f.frontWheelBallon) },
    { label: "Neumático trasero", value: fmtText(f.rearWheelBallon) },
  ];
}

export function chassisRows(
  f: MotoFichaTecnica,
  noData: string,
): SpecTableRow[] {
  return [
    { label: "Tipo de chasis", value: fmtText(f.motorcycleFrameTypeName) },
    {
      label: "Material del chasis",
      value: fmtText(f.motorcycleFrameMaterialName),
    },
    {
      label: "Suspensión delantera",
      value: fmtText(f.frontSuspensionTypeName),
    },
    {
      label: "Recorrido suspensión delantera",
      value: fmtNum(f.frontSuspensionTravel, "mm"),
    },
    {
      label: "Nº suspensiones traseras",
      value: fmtCount(f.rearNumSuspensions, noData),
    },
    {
      label: "Recorrido suspensión trasera",
      value: fmtNum(f.rearSuspensionTravel, "mm"),
    },
  ];
}

/** Drop the rows nobody filled in: a blank row tells the reader nothing. */
export function withData(rows: SpecTableRow[], noData: string): SpecTableRow[] {
  return rows.filter(
    ({ value }) => value != null && value !== "-" && value !== noData,
  );
}

export function combustionRows(
  e: CombustionEngineSpec,
  noData: string,
): SpecTableRow[] {
  return [
    { label: "Cilindrada", value: fmtNum(e.engineDisplacement, "cc") },
    {
      label: "Potencia",
      value: fmtAtRpm(e.horsePower, "CV", e.powerRPM, noData),
    },
    {
      label: "Par máximo",
      value: fmtAtRpm(e.maxTorqueNP, "N·m", e.maxTorqueRPM, noData),
    },
    { label: "Nº de cilindros", value: fmtCount(e.numberOfCylinders, noData) },
    { label: "Diámetro del pistón", value: fmtNum(e.pistonDiameter, "mm") },
    { label: "Carrera del pistón", value: fmtNum(e.pistonStroke, "mm") },
    {
      label: "Relación de compresión",
      value:
        e.compressionRatio && e.compressionRatio !== 0
          ? `${e.compressionRatio}:1`
          : noData,
    },
    { label: "Alimentación", value: fmtText(e.fuelFeedingName) },
    { label: "Distribución", value: fmtText(e.distributionName) },
    { label: "Refrigeración", value: fmtText(e.refrigerationName) },
    { label: "Encendido", value: fmtText(e.ignitionType) },
    { label: "Caja de cambios", value: fmtText(e.gearboxName) },
  ];
}

export function electricRows(
  e: ElectricEngineSpec,
  noData: string,
): SpecTableRow[] {
  return [
    { label: "Potencia", value: fmtNum(e.powerKW, "kW") },
    { label: "Potencia pico", value: fmtNum(e.powerPM, "kW") },
    { label: "Par", value: fmtNum(e.torque, "N·m") },
    { label: "Régimen", value: fmtNum(e.rpm, "rpm") },
    { label: "Nº de motores", value: fmtCount(e.numberOfMotors, noData) },
    { label: "Batería", value: fmtText(e.batteryName) },
    { label: "Voltaje de batería", value: fmtNum(e.batteryVolts, "V") },
    { label: "Capacidad de batería", value: fmtNum(e.batteryCapacity, "kWh") },
  ];
}
