"use client";

import { formatMessage } from "../../../../../messages/merge.js";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { ListItem } from "../../../../generic/atoms/layout/ListItem/ListItem.js";
import { MediaThumb } from "../../../../generic/atoms/layout/MediaThumb/MediaThumb.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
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
}: TaxonomyListItemProps) {
  const m = useUiMessages();
  const countLabel =
    typeof count !== "number"
      ? m.motos.exploreModels
      : count === 0
        ? m.motos.noModels
        : formatMessage(m.motos.modelCount, { count: String(count) });
  const meta =
    subtitle ??
    (typeof count === "number"
      ? countLabel
      : variant === "class"
        ? m.motos.exploreTypes
        : m.motos.exploreModels);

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
              <Text component="span" textUnderline="hover" tone="inherit" mb="none">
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
