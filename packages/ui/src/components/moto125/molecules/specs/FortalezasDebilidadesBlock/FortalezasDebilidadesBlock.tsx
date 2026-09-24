"use client";



import * as React from "react";

import { Box } from "../../../../generic/atoms/layout/Box/Box.js";

import { Text } from "../../../../generic/atoms/typography/Text/Text.js";

import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";

import { mergeSlotProps } from "../../../../../types/slots.js";

import { useSlots } from "../../../../../types/useSlots.js";

import type { FortalezasDebilidadesBlockProps } from "./FortalezasDebilidadesBlock.type.js";

import { fortalezasDebilidadesBlockStyles } from "./FortalezasDebilidadesBlock.styles.js";



/** Pros and cons table for review articles. */

export function FortalezasDebilidadesBlock({

  fortalezas,

  debilidades,

  title,

  className,

  slots,

  slotProps,

}: FortalezasDebilidadesBlockProps) {

  const m = useUiMessages();

  const resolvedTitle = title ?? m.fortalezas.title;

  const pros = (fortalezas ?? []).filter((f) => f && f.value?.trim());

  const cons = (debilidades ?? []).filter((d) => d && d.value?.trim());

  const maxRows = Math.max(pros.length, cons.length);



  const slot = useSlots(fortalezasDebilidadesBlockStyles, {

    slots,

    slotProps,

    className,

  });



  if (maxRows === 0) return null;



  const headerProps = mergeSlotProps(

    { children: resolvedTitle },

    slot.header.props as Record<string, unknown>,

  );



  return (

    <slot.root.Component {...slot.root.props}>

      <slot.header.Component {...headerProps} />



      <Box sx={{ overflow: "xAuto", maxWidth: "md", mx: "auto" }}>

        <slot.table.Component {...slot.table.props}>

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

                    {m.fortalezas.pros}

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

                    {m.fortalezas.cons}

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

        </slot.table.Component>

      </Box>

    </slot.root.Component>

  );

}

