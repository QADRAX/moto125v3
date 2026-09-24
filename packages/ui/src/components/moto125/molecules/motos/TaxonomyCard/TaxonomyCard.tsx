"use client";

import { formatMessage } from "../../../../../messages/merge.js";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import { Image } from "../../../../generic/atoms/media/Image/Image.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { Badge } from "../../../../generic/atoms/feedback/Badge/Badge.js";
import type { TaxonomyCardProps } from "./TaxonomyCard.type.js";

/** Class/type taxonomy card (ClassCard / TypeCard parity). */
export function TaxonomyCard({
  variant = "class",
  name,
  href,
  imageUrl,
  count,
  subtitle,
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
    <Anchor href={href} aria-label={`${name} — ${countLabel}`} variant="taxonomyCard">
      <Stack
        direction="row"
        align="center"
        justify="center"
        position="relative"
        width="full"
        aspectRatio="wide"
        className="ui-media-skeleton"
      >
        <Badge variant="overlayChip" position="absolute" top="3" left="3">
          {countLabel}
        </Badge>
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={name}
            loading="lazy"
            fit="contain"
            boxMaxHeight="md"
            boxWidth="auto"
            interactive
          />
        ) : null}
      </Stack>
      <Box p="md">
        <Heading level={4} appearance="card">
          {name}
        </Heading>
        <Text component="p" variant="caption" mt="xs" mb="none" opacity="muted">
          {footer}
        </Text>
      </Box>
    </Anchor>
  );
}
