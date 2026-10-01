"use client";

import * as React from "react";
import { useUi } from "../../../../../contexts/UiProvider/UiProvider.js";
import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Image } from "../../../../generic/atoms/media/Image/Image.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import type { HeaderBrandProps } from "./HeaderBrand.type.js";

/** Pixel heights kept in sync with class map — fixed sizes avoid reflow flicker. */
const SIZE_PX = {
  sm: 28,
  md: 32,
  lg: 40,
  xl: 48,
  /** Shared by main + compact header bars (h-14). */
  bar: 44,
} as const;

export function HeaderBrand({
  siteName,
  logoUrl,
  logoAlt,
  size = "bar",
  href = "/",
  onNavigate,
}: HeaderBrandProps) {
  const { Link } = useUi();
  const px = SIZE_PX[size];
  const wordmarkSize = size === "bar" ? "bar" : "compact";

  return (
    <Anchor
      component={Link}
      href={href}
      variant="inherit"
      tone="inherit"
      underline="none"
      aria-label={siteName}
      onClick={onNavigate}
    >
      <Stack direction="row" align="center" gap="md">
        {logoUrl ? (
          <Image
            src={logoUrl}
            alt={logoAlt ?? siteName}
            display="block"
            boxWidth="auto"
            style={{ height: px, width: "auto" }}
            width={Math.round(px * 4)}
            height={px}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            reveal={false}
            draggable={false}
          />
        ) : (
          <Text
            component="span"
            variant={
              wordmarkSize === "bar"
                ? "brandWordmarkBar"
                : "brandWordmarkCompact"
            }
          >
            {siteName}
          </Text>
        )}
      </Stack>
    </Anchor>
  );
}
