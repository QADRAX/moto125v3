"use client";

import { Menu } from "../../../../shared/molecules/navigation/Menu/Menu.js";
import { ArticleDockMark } from "../ArticleDockMark/ArticleDockMark.js";
import { ArticleDockMenuGroups } from "../ArticleDockMenuGroups/ArticleDockMenuGroups.js";
import { resolveDockGroups } from "./ArticleDockEntityChip.utils.js";
import type { ArticleDockEntityChipProps } from "./ArticleDockEntityChip.type.js";

/**
 * One brand dock trigger with an upward redirect menu (ficha + filtered articulos).
 */
export function ArticleDockEntityChip({
  title,
  imageUrl,
  imageAlt,
  exclusiveId,
  groups,
  items,
}: ArticleDockEntityChipProps) {
  const resolvedGroups = resolveDockGroups({ title, groups, items });

  return resolvedGroups.length ? (
    <Menu
      aria-label={title}
      exclusiveId={exclusiveId}
      size="md"
      anchorSide="up"
      closeOnSelect
      triggerLabel={title}
      triggerChildren={
        <ArticleDockMark
          label={title}
          imageUrl={imageUrl}
          imageAlt={imageAlt}
        />
      }
      triggerSize="mark"
    >
      <ArticleDockMenuGroups groups={resolvedGroups} />
    </Menu>
  ) : null;
}
