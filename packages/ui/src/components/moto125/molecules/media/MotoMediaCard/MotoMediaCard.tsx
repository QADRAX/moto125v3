"use client";

import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Image } from "../../../../generic/atoms/media/Image/Image.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { CardActionArea } from "../../../../generic/atoms/surfaces/CardActionArea/CardActionArea.js";
import { CardMedia } from "../../../../generic/atoms/surfaces/CardMedia/CardMedia.js";
import { CatalogCardShell } from "../../../atoms/catalog/CatalogCardShell/CatalogCardShell.js";
import { CatalogCardTitleBar } from "../../../atoms/catalog/CatalogCardTitleBar/CatalogCardTitleBar.js";
import { CatalogCardMediaBadge } from "../../../atoms/catalog/CatalogCardMediaBadge/CatalogCardMediaBadge.js";
import { mediaUrl } from "../../../../../utils/mediaUrl.js";
import { formatMotoPrice } from "../../../../../utils/formatMotoPrice.js";
import { catalogHref } from "../../../../../utils/catalog/searchParams.js";
import type { MotoMediaCardProps } from "./MotoMediaCard.type.js";

/**
 * Catalog moto card — shared catalog chrome + price overlay.
 */
export function MotoMediaCard({ moto, hrefQuery }: MotoMediaCardProps) {
  const image = moto.images?.[0];
  const imageUrl = mediaUrl(image?.url);
  const brand = moto.company?.name ?? null;
  const model = moto.modelName;
  const year = moto.year ?? null;
  const href = catalogHref(`/moto/${moto.moto125Id}`, hrefQuery ?? {});

  const priceLabel = !moto.active
    ? null
    : moto.priece != null
      ? formatMotoPrice(moto.priece)
      : "---- €";

  const brandModel = [brand, model].filter(Boolean).join(" ");
  const ariaParts = [
    brandModel || model,
    year != null ? String(year) : null,
    priceLabel,
  ].filter(Boolean);
  const ariaLabel = ariaParts.join(" — ");

  return (
    <CatalogCardShell>
      <CardActionArea href={href} aria-label={ariaLabel}>
        <Stack direction="column" gap="none" height="full">
          <CardMedia aspectRatio="video">
            {imageUrl ? (
              <Image
                src={imageUrl}
                alt={image?.alternativeText ?? model}
                loading="lazy"
                fit="cover"
                fullWidth
                boxHeight="full"
                interactive
              />
            ) : null}

            {priceLabel ? (
              <CatalogCardMediaBadge>{priceLabel}</CatalogCardMediaBadge>
            ) : null}
          </CardMedia>

          <CatalogCardTitleBar>
            <Heading
              level={4}
              appearance="cardLogoTitle"
              component="span"
              truncate
              leading="none"
              tone="inherit"
            >
              <Text component="span" weight="semibold" mb="none">
                {brandModel || model}
              </Text>
              {year != null ? (
                <Text component="span" weight="normal" mb="none">
                  {" "}
                  {year}
                </Text>
              ) : null}
            </Heading>
          </CatalogCardTitleBar>
        </Stack>
      </CardActionArea>
    </CatalogCardShell>
  );
}
