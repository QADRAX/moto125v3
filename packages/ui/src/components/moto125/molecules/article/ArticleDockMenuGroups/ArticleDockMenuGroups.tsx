import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import { MenuItem } from "../../../../shared/atoms/navigation/MenuItem/MenuItem.js";
import { MenuItemText } from "../../../../shared/atoms/navigation/MenuItemText/MenuItemText.js";
import type { ArticleDockMenuGroupsProps } from "./ArticleDockMenuGroups.type.js";

/** Flat menu items per group; group labels only when several groups. */
export function ArticleDockMenuGroups({ groups }: ArticleDockMenuGroupsProps) {
  const showLabels = groups.length > 1;

  return (
    <>
      {groups.flatMap((group) => [
        showLabels ? (
          <MenuItemText key={`${group.key}-label`}>{group.label}</MenuItemText>
        ) : null,
        ...group.items.map((item) => (
          <MenuItem key={item.key} href={item.href} density="compact">
            <Text component="span" variant="dockAction" mb="none" truncate>
              {item.label}
            </Text>
          </MenuItem>
        )),
      ])}
    </>
  );
}
