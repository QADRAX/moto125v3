"use client";

import { formatMessage } from "../../../../../messages/merge.js";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Image } from "../../../../generic/atoms/media/Image/Image.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { CardActionArea } from "../../../../generic/atoms/surfaces/CardActionArea/CardActionArea.js";
import { CardMedia } from "../../../../generic/atoms/surfaces/CardMedia/CardMedia.js";
import { CatalogCardShell } from "../../../atoms/catalog/CatalogCardShell/CatalogCardShell.js";
import { CatalogCardTitleBar } from "../../../atoms/catalog/CatalogCardTitleBar/CatalogCardTitleBar.js";
import { CatalogCardMediaBadge } from "../../../atoms/catalog/CatalogCardMediaBadge/CatalogCardMediaBadge.js";
import type { TaxonomyCardProps } from "./TaxonomyCard.type.js";

/** Class/type taxonomy card — shared catalog chrome. */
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
    <CatalogCardShell>
      <CardActionArea href={href} aria-label={`${name} — ${countLabel}`}>
        <Stack direction="column" gap="none" height="full" minWidthZero>
          <CardMedia aspectRatio="video" sx={{ minWidth: 0 }}>
            <Stack
              direction="row"
              align="center"
              justify="center"
              height="full"
              width="full"
              gap="none"
              minWidthZero
            >
              <CatalogCardMediaBadge>{countLabel}</CatalogCardMediaBadge>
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
          </CardMedia>

          <CatalogCardTitleBar>
            <Heading
              level={4}
              appearance="cardLogoTitle"
              component="span"
              truncate
              minWidthZero
              leading="none"
              tone="inherit"
              title={name}
            >
              {name}
            </Heading>
          </CatalogCardTitleBar>
        </Stack>
      </CardActionArea>
    </CatalogCardShell>
  );
}
