"use client";

import * as React from "react";
import type { ArticlePrestaciones } from "@moto125/domain-types";
import { Box } from "../../../generic/atoms/Box/Box.js";
import { Text } from "../../../generic/atoms/Text/Text.js";
import { SectionHeader } from "../../../generic/molecules/SectionHeader/SectionHeader.js";
import type { PrestacionesBlockProps } from "./PrestacionesBlock.type.js";

const LABELS: Record<string, string> = {
  acc50m: "Aceleración 50 m",
  acc100m: "Aceleración 100 m",
  acc400m: "Aceleración 400 m",
  acc1000m: "Aceleración 1000 m",
  acc100kmh: "Aceleración 0-100 km/h",
  maxSpeed: "Velocidad máxima",
  consumo: "Consumo",
  autonomia: "Autonomía",
  pesoTotal: "Peso total",
  repartoTrasero: "Reparto trasero",
  repartoFrontral: "Reparto frontal",
};

/**
 * Prestaciones table/cards — parity with moto125-ui PrestacionesBlock.
 */
export function PrestacionesBlock({
  prestaciones,
  className,
}: PrestacionesBlockProps) {
  const rows = Object.entries(prestaciones).filter(
    ([, v]) => v != null && String(v).trim() !== "",
  );
  if (!rows.length) return null;

  return (
    <Box component="section" variant="section" className={className}>
      <SectionHeader>Prestaciones</SectionHeader>

      <Text variant="italicNote">
        Los datos de esta prueba han sido medidos en{" "}
        <Text component="strong" variant="emphasis">
          moto125.cc
        </Text>{" "}
        con nuestro propio equipo de telemetría y no proceden de terceros.
      </Text>

      <Box variant="specMobile">
        <Box component="ul" role="list" variant="specGrid">
          {rows.map(([k, v]) => {
            const label = LABELS[k] ?? k;
            return (
              <Box component="li" key={k} variant="specCard">
                <Text variant="specLabel">{label}</Text>
                <Text variant="specValue">{String(v)}</Text>
              </Box>
            );
          })}
        </Box>
      </Box>

      <Box variant="specDesktop">
        <Box component="table" variant="specTable">
          <Box component="tbody">
            {rows.map(([k, v], i) => {
              const label =
                LABELS[k as keyof ArticlePrestaciones] ?? LABELS[k] ?? k;
              return (
                <Box
                  component="tr"
                  key={k}
                  sx={{ bg: i % 2 === 0 ? "surface" : "surface2" }}
                >
                  <Box component="th" scope="row" variant="specTh">
                    {label}
                  </Box>
                  <Box component="td" variant="specTd">
                    {String(v)}
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
