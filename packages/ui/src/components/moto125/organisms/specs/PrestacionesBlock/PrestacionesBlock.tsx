"use client";

import * as React from "react";
import type { ArticlePrestaciones } from "@moto125/domain-types";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { SectionHeader } from "../../../../generic/molecules/content/SectionHeader/SectionHeader.js";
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

/** Bench-test metrics from moto125 telemetry, shown as cards (mobile) or table (desktop). */
export function PrestacionesBlock({
  prestaciones,
  className,
}: PrestacionesBlockProps) {
  const rows = Object.entries(prestaciones).filter(
    ([, v]) => v != null && String(v).trim() !== "",
  );
  if (!rows.length) return null;

  return (
    <Box component="section" sx={{ mt: "lg" }} className={className}>
      <SectionHeader>Prestaciones</SectionHeader>

      <Text
        variant="caption"
        sx={{ my: "sm", italic: true, color: "muted" }}
      >
        Los datos de esta prueba han sido medidos en{" "}
        <Text
          component="strong"
          variant="body"
          sx={{ m: "none", fontWeight: "semibold", color: "heading" }}
        >
          moto125.cc
        </Text>{" "}
        con nuestro propio equipo de telemetría y no proceden de terceros.
      </Text>

      <Box sx={{ visibleUntil: "md", py: "md" }}>
        <Box
          component="ul"
          role="list"
          sx={{
            display: "grid",
            gap: "sm",
            gridCols: "autoFillSpec",
            m: "none",
            p: "none",
            listStyle: "none",
          }}
        >
          {rows.map(([k, v]) => {
            const label = LABELS[k] ?? k;
            return (
              <Box
                component="li"
                key={k}
                sx={{
                  border: "default",
                  bg: "surface",
                  p: "sm",
                  textAlign: "center",
                  shadow: "sm",
                }}
              >
                <Text
                  variant="caption"
                  sx={{
                    m: "none",
                    fontSize: "xs",
                    textTransform: "uppercase",
                    tracking: "wide",
                  }}
                >
                  {label}
                </Text>
                <Text
                  variant="body"
                  sx={{ mt: "xs", mb: "none", fontWeight: "semibold" }}
                >
                  {String(v)}
                </Text>
              </Box>
            );
          })}
        </Box>
      </Box>

      <Box sx={{ visibleFrom: "md", overflow: "xAuto", py: "md" }}>
        <Box
          component="table"
          sx={{
            width: "full",
            textAlign: "center",
            borderCollapse: "separate",
            borderSpacing: "none",
            overflow: "hidden",
            shadow: "sm",
          }}
        >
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
                  <Box
                    component="th"
                    scope="row"
                    sx={{
                      width: "half",
                      py: "sm",
                      px: "md",
                      fontWeight: "medium",
                      border: "bDefault",
                    }}
                  >
                    {label}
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
