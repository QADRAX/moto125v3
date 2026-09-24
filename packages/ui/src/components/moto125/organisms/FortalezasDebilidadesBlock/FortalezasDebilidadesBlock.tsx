"use client";

import * as React from "react";
import { Box } from "../../../generic/atoms/Box/Box.js";
import { Text } from "../../../generic/atoms/Text/Text.js";
import { SectionHeader } from "../../../generic/molecules/SectionHeader/SectionHeader.js";
import { cn } from "../../../../utils/cn.js";
import type { FortalezasDebilidadesBlockProps } from "./FortalezasDebilidadesBlock.type.js";

/**
 * Pros/contras table — parity with moto125-ui FortDebBlock.
 */
export function FortalezasDebilidadesBlock({
  fortalezas,
  debilidades,
  title = "Pros y Contras",
  className,
}: FortalezasDebilidadesBlockProps) {
  const pros = (fortalezas ?? []).filter((f) => f && f.value?.trim());
  const cons = (debilidades ?? []).filter((d) => d && d.value?.trim());
  const maxRows = Math.max(pros.length, cons.length);
  if (maxRows === 0) return null;

  return (
    <Box component="section" className={cn("mt-6", className)}>
      <SectionHeader>{title}</SectionHeader>

      <Box className="overflow-x-auto max-w-3xl mx-auto">
        <Box
          component="table"
          className="w-full border-collapse shadow-sm"
        >
          <Box component="thead">
            <Box component="tr" className="bg-[var(--color-surface)]">
              <Box
                component="th"
                className="w-1/2 py-3 px-4 text-left font-semibold border-b border-[var(--color-border)]"
              >
                <Box className="inline-flex items-center gap-2">
                  <Box
                    component="span"
                    aria-hidden
                    className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 text-white text-xs font-bold"
                  >
                    ✓
                  </Box>
                  <Text component="span" className="m-0 font-semibold">
                    Pros
                  </Text>
                </Box>
              </Box>
              <Box
                component="th"
                className="w-1/2 py-3 px-4 text-left font-semibold border-b border-[var(--color-border)]"
              >
                <Box className="inline-flex items-center gap-2">
                  <Box
                    component="span"
                    aria-hidden
                    className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-rose-600 text-white text-xs font-bold"
                  >
                    ✕
                  </Box>
                  <Text component="span" className="m-0 font-semibold">
                    Contras
                  </Text>
                </Box>
              </Box>
            </Box>
          </Box>
          <Box component="tbody">
            {Array.from({ length: maxRows }).map((_, i) => (
              <Box
                component="tr"
                key={i}
                className={
                  i % 2 === 0
                    ? "bg-[var(--color-surface)]"
                    : "bg-[var(--color-surface-2,#fafafa)]"
                }
              >
                <Box
                  component="td"
                  className="py-3 px-4 border-b border-[var(--color-border)] align-top"
                >
                  {pros[i]?.value ?? ""}
                </Box>
                <Box
                  component="td"
                  className="py-3 px-4 border-b border-[var(--color-border)] align-top"
                >
                  {cons[i]?.value ?? ""}
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
