"use client";

import * as React from "react";
import { useUi } from "../../../../../contexts/UiProvider/UiProvider.js";
import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Image } from "../../../../generic/atoms/media/Image/Image.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { cn } from "../../../../../utils/cn.js";
import type { HeaderBrandProps } from "./HeaderBrand.type.js";

/** Pixel heights kept in sync with class map — fixed sizes avoid reflow flicker. */
const SIZE_PX = {
  sm: 28,
  md: 32,
  lg: 40,
  xl: 48,
  /** Shared by main + compact header bars (h-12). */
  bar: 32,
} as const;

export function HeaderBrand({
  siteName,
  logoUrl,
  logoAlt,
  size = "bar",
  href = "/",
  className,
  onNavigate,
}: HeaderBrandProps) {
  const { Link } = useUi();
  const px = SIZE_PX[size];

  return (
    <Anchor
      component={Link}
      href={href}
      variant="inherit"
      sx={{
        noUnderline: true,
        color: "inherit",
      }}
      className={cn(className)}
      aria-label={siteName}
      onClick={onNavigate}
    >
      <Stack direction="row" align="center" gap="md">
      {logoUrl ? (
        <Image
          src={logoUrl}
          alt={logoAlt ?? siteName}
          sx={{ display: "block", width: "auto", maxWidth: "full" }}
          style={{ height: px, width: "auto" }}
          width={Math.round(px * 4)}
          height={px}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          draggable={false}
        />
      ) : (
        <Text
          component="span"
          variant="body"
          sx={{
            font: "heading",
            fontWeight: "bold",
            color: "heading",
            fontSize: size === "bar" ? "lg" : "base",
          }}
        >
          {siteName}
        </Text>
      )}
      </Stack>
    </Anchor>
  );
}
