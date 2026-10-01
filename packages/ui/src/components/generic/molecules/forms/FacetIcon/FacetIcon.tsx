"use client";

import { Box } from "../../../atoms/layout/Box/Box.js";
import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import { Image } from "../../../atoms/media/Image/Image.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import {
  PowertrainIcon,
  powertrainIconKind,
} from "../../../atoms/icons/PowertrainIcon.js";

export type FacetIconVariant = "tile" | "plain";

export type FacetIconProps = {
  /** Remote PNG/JPG from Strapi (brand / type / class). */
  iconUrl?: string;
  /** Powertrain value (`electrico`, `combustion`, `hibrido`) for SVG. */
  powertrainValue?: string;
  /** Fallback initials when no image. */
  label?: string;
  size?: "sm" | "md" | "lg";
  /**
   * `tile` — bordered padded box (legacy).
   * `plain` — transparent PNG, no box (marcas / clases / tipos).
   */
  variant?: FacetIconVariant;
};

const SIZE_BOX = {
  sm: "2xs" as const,
  md: "xs" as const,
  lg: "sm" as const,
};

const SIZE_PX = { sm: 16, md: 20, lg: 28 } as const;

const POWERTRAIN_COLOR = {
  electric: "#0369a1",
  hybrid: "#047857",
  combustion: "#92400e",
} as const;

/**
 * Unified facet thumbnail: plain Strapi PNG, or powertrain SVG.
 */
export function FacetIcon({
  iconUrl,
  powertrainValue,
  label,
  size = "md",
  variant = "tile",
}: FacetIconProps) {
  const px = SIZE_PX[size];
  const box = SIZE_BOX[size];

  if (iconUrl) {
    if (variant === "plain") {
      return (
        <Stack
          component="span"
          direction="row"
          align="center"
          justify="center"
          shrink={0}
          width={box}
          height={box}
          overflow="visible"
          bg="transparent"
        >
          <Image
            src={iconUrl}
            alt=""
            fit="contain"
            boxWidth="full"
            boxHeight="full"
            width={px}
            height={px}
            reveal={false}
          />
        </Stack>
      );
    }
    return (
      <Box
        display="inlineFlex"
        shrink={0}
        width={box}
        height={box}
        overflow="hidden"
        rounded="md"
        border="default"
        bg="white"
        p="xs"
      >
        <Image
          src={iconUrl}
          alt=""
          fit="contain"
          boxWidth="full"
          boxHeight="full"
          width={px}
          height={px}
          reveal={false}
        />
      </Box>
    );
  }

  if (powertrainValue) {
    const kind = powertrainIconKind(powertrainValue);
    return (
      <Stack
        component="span"
        direction="row"
        align="center"
        justify="center"
        shrink={0}
        width={box}
        height={box}
        position="relative"
        bg="transparent"
        style={{ color: POWERTRAIN_COLOR[kind] }}
      >
        <PowertrainIcon kind={kind} size={Math.round(px * 0.9)} />
      </Stack>
    );
  }

  if (variant === "plain") {
    return null;
  }

  const initials = (label ?? "?").trim().slice(0, 2).toUpperCase() || "?";
  return (
    <Stack
      component="span"
      direction="row"
      align="center"
      justify="center"
      shrink={0}
      width={box}
      height={box}
      rounded="md"
      border="default"
      bg="surface2"
    >
      <Text component="span" variant="meta" mb="none">
        {initials}
      </Text>
    </Stack>
  );
}
