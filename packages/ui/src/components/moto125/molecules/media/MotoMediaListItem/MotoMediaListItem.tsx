"use client";

import { ListItem } from "../../../../generic/atoms/layout/ListItem/ListItem.js";
import { MediaThumb } from "../../../../generic/atoms/layout/MediaThumb/MediaThumb.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { mediaUrl } from "../../../../../utils/mediaUrl.js";
import { formatMotoPrice } from "../../../../../utils/formatMotoPrice.js";
import { catalogHref } from "../../../../../utils/catalog/searchParams.js";
import type { MotoMediaListItemProps } from "./MotoMediaListItem.type.js";

/**
 * Horizontal moto catalog row (thumb + brand/model + meta).
 * Pair with {@link List} for catalog browse list mode — sibling of RelatedArticleRow.
 */
export function MotoMediaListItem({ moto, hrefQuery }: MotoMediaListItemProps) {
  const image = moto.images?.[0];
  const imageUrl = mediaUrl(image?.url);
  const brand = moto.company?.name ?? null;
  const model = moto.modelName;
  const year = moto.year ?? null;
  const brandModel = [brand, model].filter(Boolean).join(" ");
  const title = brandModel || model || "Moto";
  const href = catalogHref(`/moto/${moto.moto125Id}`, hrefQuery ?? {});
  const priceLabel = !moto.active
    ? null
    : moto.priece != null
      ? formatMotoPrice(moto.priece)
      : null;
  const typeLabel =
    moto.motoType?.fullName ?? moto.motoType?.name ?? null;

  const metaParts = [
    year != null ? String(year) : null,
    typeLabel,
    priceLabel,
  ].filter(Boolean);

  return (
    <ListItem>
      <Anchor
        href={href}
        display="block"
        hoverBg="subtle"
        transition="colors"
        group
      >
        <Stack direction="row" align="center" gap="sm">
          <MediaThumb
            src={imageUrl}
            alt={image?.alternativeText ?? title}
            size="md"
            variant="photo"
            rounded={false}
          />
          <Stack
            direction="column"
            justify="center"
            gap="none"
            grow
            minWidthZero
          >
            <Heading level={3} appearance="card" lineClamp={2} minWidthZero>
              <Text component="span" textUnderline="hover">
                <Text component="span" weight="semibold" mb="none">
                  {brandModel || model}
                </Text>
                {year != null ? (
                  <Text component="span" weight="normal" mb="none">
                    {" "}
                    {year}
                  </Text>
                ) : null}
              </Text>
            </Heading>
            {metaParts.length > 0 ? (
              <Text component="p" variant="meta" mt="xs" opacity="muted">
                {metaParts.join(" · ")}
              </Text>
            ) : null}
          </Stack>
        </Stack>
      </Anchor>
    </ListItem>
  );
}
