import type * as React from "react";
import { GridIcon } from "../../../../generic/atoms/icons/GridIcon.js";
import { Grid2Icon } from "../../../../generic/atoms/icons/Grid2Icon.js";
import { Grid3Icon } from "../../../../generic/atoms/icons/Grid3Icon.js";
import { Grid4Icon } from "../../../../generic/atoms/icons/Grid4Icon.js";
import { ListIcon } from "../../../../generic/atoms/icons/ListIcon.js";
import { GroupFlatIcon } from "../../../../generic/atoms/icons/GroupFlatIcon.js";
import { GroupTypeIcon } from "../../../../generic/atoms/icons/GroupTypeIcon.js";
import type { CatalogViewIconId } from "../../../../../utils/catalog/viewOptions.js";

export const VIEW_MENU_ICON_SIZE = 18;
export const VIEW_MENU_OPTION_ICON_SIZE = 16;

export function resolveViewIcon(
  id?: CatalogViewIconId,
): React.ElementType<{ size?: number }> {
  switch (id) {
    case "list":
      return ListIcon;
    case "grid-2":
      return Grid2Icon;
    case "grid-3":
      return Grid3Icon;
    case "grid-4":
      return Grid4Icon;
    case "group-flat":
      return GroupFlatIcon;
    case "group-type":
      return GroupTypeIcon;
    default:
      return GridIcon;
  }
}
