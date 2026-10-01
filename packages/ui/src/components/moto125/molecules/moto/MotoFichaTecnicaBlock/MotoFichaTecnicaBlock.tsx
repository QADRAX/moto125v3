"use client";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";

import type {
  CombustionEngineSpec,
  ElectricEngineSpec,
  MotoFichaTecnica,
} from "@moto125/domain-types";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Table } from "../../../../generic/atoms/data/Table/Table.js";
import { TableBody } from "../../../../generic/atoms/data/TableBody/TableBody.js";
import { Section } from "../../../../generic/molecules/content/Section/Section.js";
import { SpecKeyValueRow } from "../../../atoms/specs/SpecKeyValueRow/SpecKeyValueRow.js";
import type { MotoFichaTecnicaBlockProps } from "./MotoFichaTecnicaBlock.type.js";

type RowDef = { label: string; value?: string };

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

function SpecRowsTable({
  rows,
  noData,
}: {
  rows: RowDef[];
  noData: string;
}) {
  if (!rows.length) return null;
  return (
    <Table stickyScroll mx="auto" maxWidth="lg">
      <TableBody>
        {rows.map((r, i) => (
          <SpecKeyValueRow
            key={r.label}
            label={r.label}
            value={r.value}
            index={i}
            noData={noData}
          />
        ))}
      </TableBody>
    </Table>
  );
}

function ChassisTable({ f, title }: { f: MotoFichaTecnica; title: string }) {
  const m = useUiMessages();
  const noData = m.common.noData;
  const rows: RowDef[] = [
    { label: "Ancho", value: fmtNum(f.width, "mm") },
    { label: "Alto", value: fmtNum(f.height, "mm") },
    { label: "Longitud", value: fmtNum(f.longitude, "mm") },
    { label: "Distancia entre ejes", value: fmtNum(f.wheelbase, "mm") },
    { label: "Altura del asiento", value: fmtNum(f.seatHeight, "mm") },
    { label: "Peso total", value: fmtNum(f.totalWeight, "kg") },
    { label: "Capacidad del depósito", value: fmtNum(f.depositCapacity, "L") },
    {
      label: "Neumático delantero (balón)",
      value: fmtText(f.frontWheelBallon),
    },
    { label: "Neumático trasero (balón)", value: fmtText(f.rearWheelBallon) },
    {
      label: "Diámetro freno delantero",
      value: fmtNum(f.frontBreakDiameter, "mm"),
    },
    { label: "Tipo freno delantero", value: fmtText(f.frontBreakTypeName) },
    {
      label: "Diámetro freno trasero",
      value: fmtNum(f.rearBreakDiameter, "mm"),
    },
    { label: "Tipo freno trasero", value: fmtText(f.rearBreakTypeName) },
    {
      label: "Nº suspensiones traseras",
      value:
        f.rearNumSuspensions != null && f.rearNumSuspensions !== 0
          ? String(f.rearNumSuspensions)
          : noData,
    },
    {
      label: "Recorrido suspensión delantera",
      value: fmtNum(f.frontSuspensionTravel, "mm"),
    },
    {
      label: "Recorrido suspensión trasera",
      value: fmtNum(f.rearSuspensionTravel, "mm"),
    },
    {
      label: "Reparto tren delantero",
      value:
        f.frontTrainDistribution != null && f.frontTrainDistribution !== 0
          ? `${f.frontTrainDistribution} %`
          : noData,
    },
    {
      label: "Reparto tren trasero",
      value:
        f.rearTrainDistribution != null && f.rearTrainDistribution !== 0
          ? `${f.rearTrainDistribution} %`
          : noData,
    },
    {
      label: "Tipo de suspensión delantera",
      value: fmtText(f.frontSuspensionTypeName),
    },
    { label: "Tipo de chasis", value: fmtText(f.motorcycleFrameTypeName) },
    {
      label: "Material del chasis",
      value: fmtText(f.motorcycleFrameMaterialName),
    },
  ];
  return (
    <Box mt="xl">
      <Heading level={3} appearance="subsection" mb="md">
        {title}
      </Heading>
      <SpecRowsTable rows={rows} noData={noData} />
    </Box>
  );
}

function CombustionTable({
  e,
  title,
}: {
  e: CombustionEngineSpec;
  title: string;
}) {
  const m = useUiMessages();
  const noData = m.common.noData;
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
    { label: "Cilindrada", value: fmtNum(e.engineDisplacement, "cc") },
    { label: "Potencia", value: potencia },
    { label: "Par máximo", value: par },
    {
      label: "Nº de cilindros",
      value:
        e.numberOfCylinders != null && e.numberOfCylinders !== 0
          ? String(e.numberOfCylinders)
          : noData,
    },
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
  return (
    <Box mt="xl">
      <Heading level={3} appearance="subsection" mb="md">
        {title}
      </Heading>
      <SpecRowsTable rows={rows} noData={noData} />
    </Box>
  );
}

function ElectricTable({ e, title }: { e: ElectricEngineSpec; title: string }) {
  const m = useUiMessages();
  const noData = m.common.noData;
  const rows: RowDef[] = [
    { label: "Potencia", value: fmtNum(e.powerKW, "kW") },
    { label: "Potencia pico", value: fmtNum(e.powerPM, "kW") },
    { label: "Par", value: fmtNum(e.torque, "N·m") },
    { label: "Régimen", value: fmtNum(e.rpm, "rpm") },
    {
      label: "Nº de motores",
      value:
        e.numberOfMotors != null && e.numberOfMotors !== 0
          ? String(e.numberOfMotors)
          : noData,
    },
    { label: "Batería", value: fmtText(e.batteryName) },
    { label: "Voltaje de batería", value: fmtNum(e.batteryVolts, "V") },
    { label: "Capacidad de batería", value: fmtNum(e.batteryCapacity, "kWh") },
  ];
  return (
    <Box mt="xl">
      <Heading level={3} appearance="subsection" mb="md">
        {title}
      </Heading>
      <SpecRowsTable rows={rows} noData={noData} />
    </Box>
  );
}

/** Ficha técnica tables (MotoSpecs parity). */
export function MotoFichaTecnicaBlock({ ficha }: MotoFichaTecnicaBlockProps) {
  const m = useUiMessages();
  const noData =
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

  if (noData) {
    return (
      <Section title={m.fichaTecnica.title} mt="xl">
        <Text component="p" variant="caption" mt="sm" textAlign="center" italic>
          {m.fichaTecnica.empty}
        </Text>
      </Section>
    );
  }

  return (
    <Section title={m.fichaTecnica.title} mt="xl">
      <ChassisTable f={ficha!} title={m.fichaTecnica.sections.dimensions} />
      {ficha?.combustionEngine ? (
        <CombustionTable
          e={ficha.combustionEngine}
          title={m.fichaTecnica.sections.combustion}
        />
      ) : null}
      {ficha?.electricEngine ? (
        <ElectricTable
          e={ficha.electricEngine}
          title={m.fichaTecnica.sections.electric}
        />
      ) : null}
    </Section>
  );
}
