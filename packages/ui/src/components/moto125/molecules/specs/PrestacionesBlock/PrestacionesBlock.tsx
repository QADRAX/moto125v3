"use client";



import * as React from "react";

import type { ArticlePrestaciones } from "@moto125/domain-types";

import { Box } from "../../../../generic/atoms/layout/Box/Box.js";

import { Text } from "../../../../generic/atoms/typography/Text/Text.js";

import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";

import { mergeSlotProps } from "../../../../../types/slots.js";

import { useSlots } from "../../../../../types/useSlots.js";

import type { PrestacionesBlockProps } from "./PrestacionesBlock.type.js";

import { prestacionesBlockStyles } from "./PrestacionesBlock.styles.js";



/** Bench-test metrics from moto125 telemetry, shown as cards (mobile) or table (desktop). */

export function PrestacionesBlock({

  prestaciones,

  className,

  slots,

  slotProps,

}: PrestacionesBlockProps) {

  const m = useUiMessages();

  const rows = Object.entries(prestaciones).filter(

    ([, v]) => v != null && String(v).trim() !== "",

  );



  const slot = useSlots(prestacionesBlockStyles, {

    slots,

    slotProps,

    className,

    extras: {

      disclaimer: { children: m.prestaciones.disclaimer },

    },

  });



  if (!rows.length) return null;



  const headerProps = mergeSlotProps(

    { children: m.prestaciones.title },

    slot.header.props as Record<string, unknown>,

  );



  const labelFor = (k: string) =>

    m.prestaciones.labels[k] ??

    m.prestaciones.labels[k as keyof typeof m.prestaciones.labels] ??

    k;



  return (

    <slot.root.Component {...slot.root.props}>

      <slot.header.Component {...headerProps} />



      <slot.disclaimer.Component {...slot.disclaimer.props} />



      <Box sx={{ visibleUntil: "md", py: "md" }}>

        <slot.mobileList.Component {...slot.mobileList.props}>

          {rows.map(([k, v]) => {

            const label = labelFor(k);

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

        </slot.mobileList.Component>

      </Box>



      <Box sx={{ visibleFrom: "md", overflow: "xAuto", py: "md" }}>

        <slot.desktopTable.Component {...slot.desktopTable.props}>

          <Box component="tbody">

            {rows.map(([k, v], i) => {

              const label =

                labelFor(k) ??

                labelFor(k as keyof ArticlePrestaciones);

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

        </slot.desktopTable.Component>

      </Box>

    </slot.root.Component>

  );

}

