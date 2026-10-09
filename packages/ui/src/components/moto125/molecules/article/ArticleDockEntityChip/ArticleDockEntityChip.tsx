"use client";

import * as React from "react";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { MenuItem } from "../../../../generic/atoms/navigation/MenuItem/MenuItem.js";
import { MenuItemText } from "../../../../generic/atoms/navigation/MenuItemText/MenuItemText.js";
import { Menu } from "../../../../generic/molecules/navigation/Menu/Menu.js";
import {
  ArticleDockMark,
  ARTICLE_DOCK_MARK_TRIGGER_STYLE,
} from "../ArticleDockMark/ArticleDockMark.js";
import type { ArticleWatchDockMenuGroup } from "../ArticleWatchDock/ArticleWatchDock.type.js";
import type { ArticleDockEntityChipProps } from "./ArticleDockEntityChip.type.js";

function renderGroups(groups: ArticleWatchDockMenuGroup[]) {
  return groups.flatMap((group, index) => {
    const nodes: React.ReactNode[] = [];
    if (groups.length > 1) {
      nodes.push(
        <MenuItemText key={`${group.key}-label`}>{group.label}</MenuItemText>,
      );
    }
    for (const item of group.items) {
      nodes.push(
        <MenuItem key={item.key} href={item.href} density="compact">
          <Text component="span" variant="dockAction" mb="none" truncate>
            {item.label}
          </Text>
        </MenuItem>,
      );
    }
    // Silence unused when single group — index kept for stable keys above.
    void index;
    return nodes;
  });
}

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
  const resolvedGroups = groups?.length
    ? groups
    : items?.length
      ? [
          {
            key: "legacy",
            label: title,
            items: items
              .filter((i) => !i.section)
              .map(({ key, href, label }) => ({ key, href, label })),
          },
        ]
      : [];

  if (!resolvedGroups.length) return null;

  return (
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
      slotProps={{
        trigger: {
          sx: {
            color: "heading",
            overflow: "visible",
            bg: "transparent",
          },
          style: ARTICLE_DOCK_MARK_TRIGGER_STYLE,
        },
      }}
    >
      {renderGroups(resolvedGroups)}
    </Menu>
  );
}
