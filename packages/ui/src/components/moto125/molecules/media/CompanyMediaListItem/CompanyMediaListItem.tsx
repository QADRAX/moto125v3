"use client";

import { ListItem } from "../../../../generic/atoms/layout/ListItem/ListItem.js";
import { MediaThumb } from "../../../../generic/atoms/layout/MediaThumb/MediaThumb.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { mediaUrl } from "../../../../../utils/mediaUrl.js";
import { catalogHref } from "../../../../../utils/catalog/searchParams.js";
import { slugify } from "../../../../../utils/slugify.js";
import type { CompanyMediaListItemProps } from "./CompanyMediaListItem.type.js";

/**
 * Horizontal brand catalog row (logo + name + meta).
 * Pair with {@link List} for catalog browse list mode.
 */
export function CompanyMediaListItem({
  company,
  meta,
  badgeLabel,
  hrefQuery,
}: CompanyMediaListItemProps) {
  const title = company.name;
  const imageUrl = mediaUrl(company.image?.url);
  const href = catalogHref(`/marcas/${slugify(company.name)}`, hrefQuery ?? {});
  const metaLabel = meta ?? badgeLabel ?? null;

  return (
    <ListItem>
      <Anchor
        href={href}
        display="block"
        hoverBg="subtle"
        transition="colors"
        group
      >
        <Stack direction="row" align="center" gap="sm" minWidthZero>
          <MediaThumb
            src={imageUrl}
            alt={company.image?.alternativeText ?? title}
            size="md"
            variant="logo"
            rounded={false}
          />
          <Stack
            direction="column"
            justify="center"
            gap="none"
            grow
            minWidthZero
          >
            <Heading
              level={3}
              appearance="listTitle"
              truncate
              minWidthZero
              title={title}
            >
              <Text component="span" textUnderline="hover" tone="inherit" mb="none">
                {title}
              </Text>
            </Heading>
            {metaLabel ? (
              <Text component="p" variant="listMeta" mt="xs" truncate mb="none">
                {metaLabel}
              </Text>
            ) : null}
          </Stack>
        </Stack>
      </Anchor>
    </ListItem>
  );
}
