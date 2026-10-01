"use client";

import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Image } from "../../../../generic/atoms/media/Image/Image.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { HEADER_BRAND_SIZE_PX } from "./HeaderBrand.constants.js";
import type { HeaderBrandProps } from "./HeaderBrand.type.js";

export function HeaderBrand({
  siteName,
  logoUrl,
  logoAlt,
  size = "bar",
  href = "/",
  onNavigate,
  Link,
}: HeaderBrandProps) {
  const px = HEADER_BRAND_SIZE_PX[size];
  const wordmarkSize = size === "bar" ? "bar" : "compact";

  return (
    <Anchor
      component={Link ?? "a"}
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
