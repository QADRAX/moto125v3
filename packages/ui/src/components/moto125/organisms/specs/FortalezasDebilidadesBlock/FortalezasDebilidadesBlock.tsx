"use client";

import * as React from "react";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { SectionHeader } from "../../../../generic/molecules/content/SectionHeader/SectionHeader.js";
import type { FortalezasDebilidadesBlockProps } from "./FortalezasDebilidadesBlock.type.js";

/** Pros and cons table for review articles. */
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
    <Box component="section" sx={{ mt: "lg" }} className={className}>
      <SectionHeader>{title}</SectionHeader>

      <Box sx={{ overflow: "xAuto", maxWidth: "md", mx: "auto" }}>
        <Box
          component="table"
          sx={{ width: "full", borderCollapse: "collapse", shadow: "sm" }}
        >
          <Box component="thead">
            <Box component="tr" sx={{ bg: "surface" }}>
              <Box
                component="th"
                sx={{
                  width: "half",
                  py: "sm",
                  px: "md",
                  textAlign: "left",
                  fontWeight: "semibold",
                  border: "bDefault",
                }}
              >
                <Box
                  sx={{
                    display: "inlineFlex",
                    alignItems: "center",
                    gap: "sm",
                  }}
                >
                  <Box
                    component="span"
                    aria-hidden
                    sx={{
                      display: "inlineFlex",
                      alignItems: "center",
                      justifyContent: "center",
                      rounded: "full",
                      bg: "success",
                      color: "white",
                      fontSize: "xs",
                      fontWeight: "bold",
                    }}
                    style={{ width: 20, height: 20 }}
                  >
                    ✓
                  </Box>
                  <Text
                    component="span"
                    variant="body"
                    sx={{ m: "none", fontWeight: "semibold", color: "heading" }}
                  >
                    Pros
                  </Text>
                </Box>
              </Box>
              <Box
                component="th"
                sx={{
                  width: "half",
                  py: "sm",
                  px: "md",
                  textAlign: "left",
                  fontWeight: "semibold",
                  border: "bDefault",
                }}
              >
                <Box
                  sx={{
                    display: "inlineFlex",
                    alignItems: "center",
                    gap: "sm",
                  }}
                >
                  <Box
                    component="span"
                    aria-hidden
                    sx={{
                      display: "inlineFlex",
                      alignItems: "center",
                      justifyContent: "center",
                      rounded: "full",
                      bg: "danger",
                      color: "white",
                      fontSize: "xs",
                      fontWeight: "bold",
                    }}
                    style={{ width: 20, height: 20 }}
                  >
                    ✕
                  </Box>
                  <Text
                    component="span"
                    variant="body"
                    sx={{ m: "none", fontWeight: "semibold", color: "heading" }}
                  >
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
                <Box
                  component="td"
                  sx={{ py: "sm", px: "md", border: "bDefault", verticalAlign: "top" }}
                >
                  {pros[i]?.value ?? ""}
                </Box>
                <Box
                  component="td"
                  sx={{ py: "sm", px: "md", border: "bDefault", verticalAlign: "top" }}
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
