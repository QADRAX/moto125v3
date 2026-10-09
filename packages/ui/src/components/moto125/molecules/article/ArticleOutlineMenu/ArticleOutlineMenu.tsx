"use client";

import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { OutlineIcon } from "../../../../generic/atoms/icons/OutlineIcon.js";
import { MenuOption } from "../../../../generic/atoms/navigation/MenuOption/MenuOption.js";
import { Menu } from "../../../../generic/molecules/navigation/Menu/Menu.js";
import { ArticleOutlineDockLabel } from "../ArticleOutlineDockLabel/ArticleOutlineDockLabel.js";
import { ARTICLE_OUTLINE_MENU_ICON_SIZE } from "./ArticleOutlineMenu.constants.js";
import type { ArticleOutlineMenuProps } from "./ArticleOutlineMenu.type.js";
import {
  activeArticleOutlineLabel,
  outlineLevelPrefix,
  outlineRowIndent,
} from "./ArticleOutlineMenu.utils.js";

/** moto125 sealed article outline control for browse chrome (dock IconButton). */
export function ArticleOutlineMenu({
  label,
  items,
  activeId = null,
  activeIndex = 0,
  onSelect,
}: ArticleOutlineMenuProps) {
  const locationLabel = activeArticleOutlineLabel(items, activeId, label);

  if (!items.length) return null;

  return (
    <Menu
      aria-label={label}
      exclusiveId="outline"
      size="md"
      closeOnSelect
      triggerLabel={locationLabel}
      triggerChildren={
        <>
          <OutlineIcon size={ARTICLE_OUTLINE_MENU_ICON_SIZE} />
          <ArticleOutlineDockLabel text={locationLabel} index={activeIndex} />
        </>
      }
    >
      {items.map((item) => {
        const selected = item.id === activeId;
        const prefix = outlineLevelPrefix(item.level);
        return (
          <MenuOption
            key={item.id}
            selected={selected}
            density="compact"
            onClick={() => onSelect(item.id)}
          >
            <Box pl={outlineRowIndent(item.level)} grow minWidthZero>
              <Text
                component="span"
                variant="dockAction"
                display="block"
                tone={selected ? "primary" : "heading"}
                mb="none"
              >
                {prefix}
                {item.label}
              </Text>
            </Box>
          </MenuOption>
        );
      })}
    </Menu>
  );
}
