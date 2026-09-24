"use client";

import * as React from "react";
import type { ArticlePrestaciones } from "@moto125/domain-types";
import { Box } from "../../../generic/atoms/Box/Box.js";
import { Text } from "../../../generic/atoms/Text/Text.js";
import { SectionHeader } from "../../../generic/molecules/SectionHeader/SectionHeader.js";
import { cn } from "../../../../utils/cn.js";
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
    <Box component="section" className={cn("mt-6", className)}>
      <SectionHeader>Prestaciones</SectionHeader>

      <Text variant="muted" className="my-2 text-sm italic">
        Los datos de esta prueba han sido medidos en{" "}
        <Text component="strong" className="m-0 font-semibold text-[var(--color-heading)]">
          moto125.cc
        </Text>{" "}
        con nuestro propio equipo de telemetría y no proceden de terceros.
      </Text>

      <Box className="md:hidden py-4">
        <Box
          component="ul"
          role="list"
          className="grid gap-3 grid-cols-[repeat(auto-fill,minmax(140px,1fr))] m-0 p-0 list-none"
        >
          {rows.map(([k, v]) => {
            const label = LABELS[k] ?? k;
            return (
              <Box
                component="li"
                key={k}
                className="border border-[var(--color-border)] bg-[var(--color-surface)] p-3 text-center shadow-sm"
              >
                <Text
                  variant="caption"
                  className="m-0 text-[10px] uppercase tracking-wide"
                >
                  {label}
                </Text>
                <Text className="mt-1 mb-0 text-base font-semibold">
                  {String(v)}
                </Text>
              </Box>
            );
          })}
        </Box>
      </Box>

      <Box className="hidden md:block overflow-x-auto py-4">
        <Box
          component="table"
          className="w-full text-center border-separate border-spacing-0 overflow-hidden shadow-sm"
        >
          <Box component="tbody">
            {rows.map(([k, v], i) => {
              const label =
                LABELS[k as keyof ArticlePrestaciones] ?? LABELS[k] ?? k;
              return (
                <Box
                  component="tr"
                  key={k}
                  className={
                    i % 2 === 0
                      ? "bg-[var(--color-surface)]"
                      : "bg-[var(--color-surface-2,#fafafa)]"
                  }
                >
                  <Box
                    component="th"
                    scope="row"
                    className="w-1/2 py-3 px-4 font-medium border-b border-[var(--color-border)]"
                  >
                    {label}
                  </Box>
                  <Box
                    component="td"
                    className="py-3 px-4 font-semibold border-b border-[var(--color-border)]"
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
