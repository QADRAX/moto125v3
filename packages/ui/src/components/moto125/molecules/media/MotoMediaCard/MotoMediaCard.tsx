"use client";

import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Image } from "../../../../generic/atoms/media/Image/Image.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { CardActionArea } from "../../../../generic/atoms/surfaces/CardActionArea/CardActionArea.js";
import { CardMedia } from "../../../../generic/atoms/surfaces/CardMedia/CardMedia.js";
import {
  PowertrainIcon,
  powertrainIconKind,
} from "../../../../generic/atoms/icons/PowertrainIcon.js";
import { Tooltip } from "../../../../generic/atoms/feedback/Tooltip/Tooltip.js";
import { CatalogCardShell } from "../../../atoms/CatalogCardShell/CatalogCardShell.js";
import { CatalogCardTitleBar } from "../../../atoms/CatalogCardTitleBar/CatalogCardTitleBar.js";
import { CatalogCardMediaBadge } from "../../../atoms/CatalogCardMediaBadge/CatalogCardMediaBadge.js";
import { mediaUrl } from "../../../../../utils/mediaUrl.js";
import { formatMotoPrice } from "../../../../../utils/formatMotoPrice.js";
import { catalogHref } from "../../../../../utils/catalog/searchParams.js";
import {
  buildMotoCardPowertrainTooltip,
  powertrainValueForMoto,
} from "../../../../../utils/catalog/powertrain.js";
import type { MotoMediaCardProps } from "./MotoMediaCard.type.js";

const POWERTRAIN_ICON_PX = 22;

/**
 * Catalog moto card — shared catalog chrome, price + powertrain overlays.
 * Tooltip: two-line engine / specs info.
 */
export function MotoMediaCard({ moto, hrefQuery }: MotoMediaCardProps) {
  const image = moto.images?.[0];
  const imageUrl = mediaUrl(image?.url);
  const brand = moto.company?.name ?? null;
  const model = moto.modelName;
  const year = moto.year ?? null;
  const powertrain = powertrainValueForMoto(moto);
  const href = catalogHref(`/moto/${moto.moto125Id}`, hrefQuery ?? {});

  const priceLabel = !moto.active
    ? null
    : moto.priece != null
      ? formatMotoPrice(moto.priece)
      : "---- €";

  const powertrainTip = buildMotoCardPowertrainTooltip(moto);

  const brandModel = [brand, model].filter(Boolean).join(" ");
  const ariaParts = [
    brandModel || model,
    year != null ? String(year) : null,
    priceLabel,
    powertrainTip?.replace(/\n/g, " — "),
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

            {powertrain ? (
              <Box
                position="absolute"
                className="right-2 top-2 z-10 text-[var(--color-heading)]"
              >
                <Tooltip label={powertrainTip ?? powertrain}>
                  <Box className="inline-flex">
                    <PowertrainIcon
                      kind={powertrainIconKind(powertrain)}
                      size={POWERTRAIN_ICON_PX}
                    />
                  </Box>
                </Tooltip>
              </Box>
            ) : null}
          </CardMedia>

          <CatalogCardTitleBar>
            <Heading
              level={4}
              appearance="cardLogoTitle"
              component="span"
              className="truncate leading-none text-inherit"
            >
              <span className="font-semibold">{brandModel || model}</span>
              {year != null ? (
                <span className="font-normal"> {year}</span>
              ) : null}
            </Heading>
          </CatalogCardTitleBar>
        </Stack>
      </CardActionArea>
    </CatalogCardShell>
  );
}
