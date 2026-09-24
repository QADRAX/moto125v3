"use client";

import { formatMessage } from "../../../../../messages/merge.js";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import { Image } from "../../../../generic/atoms/media/Image/Image.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import type { TaxonomyCardProps } from "./TaxonomyCard.type.js";

/** Class/type taxonomy card (ClassCard / TypeCard parity). */
export function TaxonomyCard({
  variant = "class",
  name,
  href,
  imageUrl,
  count,
  subtitle,
  className,
  sx,
}: TaxonomyCardProps) {
  const m = useUiMessages();
  const countLabel =
    typeof count !== "number"
      ? m.motos.exploreModels
      : count === 0
        ? m.motos.noModels
        : formatMessage(m.motos.modelCount, { count: String(count) });
  const footer =
    subtitle ??
    (variant === "class" ? m.motos.exploreTypes : m.motos.exploreModels);

  return (
    <Anchor
      href={href}
      aria-label={`${name} — ${countLabel}`}
      className={className}
      sx={{
        display: "block",
        width: "full",
        position: "relative",
        overflow: "hidden",
        rounded: "xl",
        shadow: "sm",
        group: true,
        focusRing: "primary",
        ...sx,
      }}
    >
      <Stack
        direction="row"
        align="center"
        justify="center"
        sx={{
          position: "relative",
          width: "full",
          aspectRatio: "wide",
          bg: "placeholder",
        }}
      >
        <Box
          component="span"
          sx={{
            position: "absolute",
            top: "sm",
            left: "0",
            rounded: "full",
            bg: "overlay",
            color: "white",
            px: "sm",
            py: "xs",
            fontSize: "xs",
            fontWeight: "medium",
            select: "none",
          }}
          style={{ left: 12, top: 12 }}
        >
          {countLabel}
        </Box>
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={name}
            loading="lazy"
            fit="contain"
            sx={{
              width: "auto",
              maxHeight: "md",
              dropShadow: true,
              hoverScale: "subtle",
              transition: "transform",
            }}
          />
        ) : null}
      </Stack>
      <Box sx={{ p: "md" }}>
        <Heading
          level={2}
          sx={{ m: "none", fontSize: "lg", fontWeight: "semibold", tracking: "normal" }}
        >
          {name}
        </Heading>
        <Text
          component="p"
          sx={{ mt: "xs", mb: "none", fontSize: "sm", opacity: "muted" }}
        >
          {footer}
        </Text>
      </Box>
    </Anchor>
  );
}
