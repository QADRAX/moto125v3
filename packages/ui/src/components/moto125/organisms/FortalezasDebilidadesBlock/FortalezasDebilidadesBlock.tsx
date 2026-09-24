"use client";

import * as React from "react";
import { Box } from "../../../generic/atoms/Box/Box.js";
import { Text } from "../../../generic/atoms/Text/Text.js";
import { SectionHeader } from "../../../generic/molecules/SectionHeader/SectionHeader.js";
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
    <Box component="section" variant="section" className={className}>
      <SectionHeader>{title}</SectionHeader>

      <Box variant="tableScroll">
        <Box component="table" variant="prosConsTable">
          <Box component="thead">
            <Box component="tr" variant="prosConsHead">
              <Box component="th" variant="prosConsTh">
                <Box variant="prosConsIconRow">
                  <Box
                    component="span"
                    aria-hidden
                    variant="statusChipOk"
                  >
                    ✓
                  </Box>
                  <Text component="span" variant="emphasis">
                    Pros
                  </Text>
                </Box>
              </Box>
              <Box component="th" variant="prosConsTh">
                <Box variant="prosConsIconRow">
                  <Box
                    component="span"
                    aria-hidden
                    variant="statusChipBad"
                  >
                    ✕
                  </Box>
                  <Text component="span" variant="emphasis">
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
                sx={{ bg: i % 2 === 0 ? "surface" : "surface2" }}
              >
                <Box component="td" variant="prosConsTd">
                  {pros[i]?.value ?? ""}
                </Box>
                <Box component="td" variant="prosConsTd">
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
