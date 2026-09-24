"use client";

import type {
  CombustionEngineSpec,
  ElectricEngineSpec,
  MotoFichaTecnica,
} from "@moto125/domain-types";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import type { UiMessages } from "../../../../../messages/types.js";
import { mergeSlotProps } from "../../../../../types/slots.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { MotoFichaTecnicaBlockProps } from "./MotoFichaTecnicaBlock.type.js";
import { motoFichaTecnicaBlockStyles } from "./MotoFichaTecnicaBlock.styles.js";

type RowDef = { label: string; value?: string };
type FichaCopy = UiMessages["fichaTecnica"];

function fmtNum(value: unknown, unit?: string): string {
  if (value === null || value === undefined || value === "") return "-";
  const num = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(num) || num === 0) return "-";
  const n = new Intl.NumberFormat("es-ES", {
    maximumFractionDigits: 2,
  }).format(num);
  return unit ? `${n} ${unit}` : n;
}

function fmtText(value: unknown): string {
  const s = String(value ?? "").trim();
  return s ? s : "-";
}

function cellValue(value: string | undefined, noData: string): string {
  return value && value !== "" && value !== "-" ? value : noData;
}

function SpecTable({
  rows,
  noData,
}: {
  rows: RowDef[];
  noData: string;
}) {
  if (!rows.length) return null;
  return (
    <Box sx={{ overflow: "xAuto", maxWidth: "lg", mx: "auto" }}>
      <Box
        component="table"
        sx={{
          width: "full",
          textAlign: "center",
          borderCollapse: "separate",
          borderSpacing: "none",
          shadow: "sm",
        }}
      >
        <Box component="tbody">
          {rows.map((r, i) => (
            <Box
              component="tr"
              key={r.label}
              sx={{ bg: i % 2 === 0 ? "surface" : "surface2" }}
            >
              <Box
                component="th"
                sx={{
                  width: "half",
                  py: "sm",
                  px: "md",
                  fontWeight: "medium",
                  border: "bDefault",
                }}
              >
                {r.label}
              </Box>
              <Box
                component="td"
                sx={{
                  py: "sm",
                  px: "md",
                  fontWeight: "semibold",
                  border: "bDefault",
                }}
              >
                {cellValue(r.value, noData)}
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

function ChassisTable({
  f,
  copy,
  noData,
}: {
  f: MotoFichaTecnica;
  copy: FichaCopy;
  noData: string;
}) {
  const L = copy.fields;
  const rows: RowDef[] = [
    { label: L.width, value: fmtNum(f.width, "mm") },
    { label: L.height, value: fmtNum(f.height, "mm") },
    { label: L.length, value: fmtNum(f.longitude, "mm") },
    { label: L.wheelbase, value: fmtNum(f.wheelbase, "mm") },
    { label: L.seatHeight, value: fmtNum(f.seatHeight, "mm") },
    { label: L.totalWeight, value: fmtNum(f.totalWeight, "kg") },
    { label: L.depositCapacity, value: fmtNum(f.depositCapacity, "L") },
    { label: L.frontWheelBallon, value: fmtText(f.frontWheelBallon) },
    { label: L.rearWheelBallon, value: fmtText(f.rearWheelBallon) },
    { label: L.frontBreakDiameter, value: fmtNum(f.frontBreakDiameter, "mm") },
    { label: L.frontBreakTypeName, value: fmtText(f.frontBreakTypeName) },
    { label: L.rearBreakDiameter, value: fmtNum(f.rearBreakDiameter, "mm") },
    { label: L.rearBreakTypeName, value: fmtText(f.rearBreakTypeName) },
    {
      label: L.rearSuspensions,
      value:
        f.rearNumSuspensions != null && f.rearNumSuspensions !== 0
          ? String(f.rearNumSuspensions)
          : noData,
    },
    { label: L.frontSuspensionTravel, value: fmtNum(f.frontSuspensionTravel, "mm") },
    { label: L.rearSuspensionTravel, value: fmtNum(f.rearSuspensionTravel, "mm") },
    {
      label: L.frontWeightBias,
      value:
        f.frontTrainDistribution != null && f.frontTrainDistribution !== 0
          ? `${f.frontTrainDistribution} %`
          : noData,
    },
    {
      label: L.rearWeightBias,
      value:
        f.rearTrainDistribution != null && f.rearTrainDistribution !== 0
          ? `${f.rearTrainDistribution} %`
          : noData,
    },
    { label: L.frontSuspensionTypeName, value: fmtText(f.frontSuspensionTypeName) },
    { label: L.motorcycleFrameTypeName, value: fmtText(f.motorcycleFrameTypeName) },
    { label: L.motorcycleFrameMaterialName, value: fmtText(f.motorcycleFrameMaterialName) },
  ];
  return (
    <Box component="section" sx={{ mt: "xl" }}>
      <Heading level={3} sx={{ mb: "sm", fontSize: "lg", fontWeight: "semibold" }}>
        {copy.sections.dimensions}
      </Heading>
      <SpecTable rows={rows} noData={noData} />
    </Box>
  );
}

function CombustionTable({
  e,
  copy,
  noData,
}: {
  e: CombustionEngineSpec;
  copy: FichaCopy;
  noData: string;
}) {
  const L = copy.fields;
  const potenciaBase =
    e.horsePower && e.horsePower !== 0 ? fmtNum(e.horsePower, "CV") : noData;
  const potenciaRpm =
    e.powerRPM && e.powerRPM !== 0 ? ` @ ${fmtNum(e.powerRPM, "rpm")}` : "";
  const potencia =
    potenciaBase === noData ? noData : `${potenciaBase}${potenciaRpm}`;
  const parBase =
    e.maxTorqueNP && e.maxTorqueNP !== 0
      ? fmtNum(e.maxTorqueNP, "N·m")
      : noData;
  const parRpm =
    e.maxTorqueRPM && e.maxTorqueRPM !== 0
      ? ` @ ${fmtNum(e.maxTorqueRPM, "rpm")}`
      : "";
  const par = parBase === noData ? noData : `${parBase}${parRpm}`;

  const rows: RowDef[] = [
    { label: L.engineDisplacement, value: fmtNum(e.engineDisplacement, "cc") },
    { label: L.horsePower, value: potencia },
    { label: L.maxTorque, value: par },
    {
      label: L.cylinders,
      value:
        e.numberOfCylinders != null && e.numberOfCylinders !== 0
          ? String(e.numberOfCylinders)
          : noData,
    },
    { label: L.pistonDiameter, value: fmtNum(e.pistonDiameter, "mm") },
    { label: L.pistonStroke, value: fmtNum(e.pistonStroke, "mm") },
    {
      label: L.compressionRatio,
      value:
        e.compressionRatio && e.compressionRatio !== 0
          ? `${e.compressionRatio}:1`
          : noData,
    },
    { label: L.fuelFeedingName, value: fmtText(e.fuelFeedingName) },
    { label: L.distributionName, value: fmtText(e.distributionName) },
    { label: L.refrigerationName, value: fmtText(e.refrigerationName) },
    { label: L.ignitionType, value: fmtText(e.ignitionType) },
    { label: L.gearboxName, value: fmtText(e.gearboxName) },
  ];
  return (
    <Box component="section" sx={{ mt: "xl" }}>
      <Heading level={3} sx={{ mb: "sm", fontSize: "lg", fontWeight: "semibold" }}>
        {copy.sections.combustion}
      </Heading>
      <SpecTable rows={rows} noData={noData} />
    </Box>
  );
}

function ElectricTable({
  e,
  copy,
  noData,
}: {
  e: ElectricEngineSpec;
  copy: FichaCopy;
  noData: string;
}) {
  const L = copy.fields;
  const rows: RowDef[] = [
    { label: L.electricPower, value: fmtNum(e.powerKW, "kW") },
    { label: L.powerPM, value: fmtNum(e.powerPM, "kW") },
    { label: L.electricTorque, value: fmtNum(e.torque, "N·m") },
    { label: L.rpm, value: fmtNum(e.rpm, "rpm") },
    {
      label: L.numberOfMotors,
      value:
        e.numberOfMotors != null && e.numberOfMotors !== 0
          ? String(e.numberOfMotors)
          : noData,
    },
    { label: L.batteryName, value: fmtText(e.batteryName) },
    { label: L.batteryVolts, value: fmtNum(e.batteryVolts, "V") },
    { label: L.batteryCapacity, value: fmtNum(e.batteryCapacity, "kWh") },
  ];
  return (
    <Box component="section" sx={{ mt: "xl" }}>
      <Heading level={3} sx={{ mb: "sm", fontSize: "lg", fontWeight: "semibold" }}>
        {copy.sections.electric}
      </Heading>
      <SpecTable rows={rows} noData={noData} />
    </Box>
  );
}

/** Ficha técnica tables (MotoSpecs parity). */
export function MotoFichaTecnicaBlock({
  ficha,
  className,
  sx,
  slots,
  slotProps,
}: MotoFichaTecnicaBlockProps) {
  const m = useUiMessages();
  const noData = m.common.noData;
  const copy = m.fichaTecnica;

  const slot = useSlots(motoFichaTecnicaBlockStyles, {
    slots,
    slotProps,
    className,
    sx,
  });

  const isEmpty =
    !ficha ||
    Object.values(ficha).every(
      (v) =>
        v == null ||
        v === "" ||
        (Array.isArray(v) && v.length === 0) ||
        (typeof v === "object" &&
          v &&
          Object.values(v).every((x) => x == null || x === "" || x === 0)),
    );

  const headerProps = mergeSlotProps(
    { children: copy.title },
    slot.header.props as Record<string, unknown>,
  );
  const emptyTextProps = mergeSlotProps(
    { children: copy.empty },
    slot.emptyText.props as Record<string, unknown>,
  );

  if (isEmpty) {
    return (
      <slot.root.Component {...slot.root.props}>
        <slot.header.Component {...headerProps} />
        <slot.emptyText.Component {...emptyTextProps} />
      </slot.root.Component>
    );
  }

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.header.Component {...headerProps} />
      <ChassisTable f={ficha!} copy={copy} noData={noData} />
      {ficha?.combustionEngine ? (
        <CombustionTable e={ficha.combustionEngine} copy={copy} noData={noData} />
      ) : null}
      {ficha?.electricEngine ? (
        <ElectricTable e={ficha.electricEngine} copy={copy} noData={noData} />
      ) : null}
    </slot.root.Component>
  );
}
