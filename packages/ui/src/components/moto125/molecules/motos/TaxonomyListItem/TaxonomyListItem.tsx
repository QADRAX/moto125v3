"use client";

import {
  taxonomyCountLabel,
  taxonomyExploreLabel,
} from "../../../../../moto125/utils/taxonomyLabels.js";
import { ListItem } from "../../../../shared/atoms/layout/ListItem/ListItem.js";
import { MediaThumb } from "../../../../shared/atoms/layout/MediaThumb/MediaThumb.js";
import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { Anchor } from "../../../../shared/atoms/actions/Anchor/Anchor.js";
import { Heading } from "../../../../shared/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import type { TaxonomyListItemProps } from "./TaxonomyListItem.type.js";

/**
 * Horizontal class/type taxonomy row (thumb + name + count).
 * Pair with {@link List} for catalog browse list mode — sibling of TaxonomyCard.
 */
export function TaxonomyListItem({
  variant = "class",
  name,
  href,
  imageUrl,
  count,
  subtitle,
  labels,
}: TaxonomyListItemProps) {
  const countLabel = taxonomyCountLabel(count, labels);
  const meta =
    subtitle ??
    (typeof count === "number"
      ? countLabel
      : taxonomyExploreLabel(variant, labels));

  return (
    <ListItem>
      <Anchor
        href={href}
        display="block"
        hoverBg="subtle"
        transition="colors"
        group
        aria-label={`${name} — ${countLabel}`}
      >
        <Stack direction="row" align="center" gap="sm" minWidthZero>
          <MediaThumb
            src={imageUrl}
            alt={name}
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
              title={name}
            >
              <Text
                component="span"
                textUnderline="hover"
                tone="inherit"
                mb="none"
              >
                {name}
              </Text>
            </Heading>
            <Text component="p" variant="listMeta" mt="xs" truncate mb="none">
              {meta}
            </Text>
          </Stack>
        </Stack>
      </Anchor>
    </ListItem>
  );
}
