import type * as React from "react";
import { GroupFlatIcon } from "../../../../shared/atoms/icons/GroupFlatIcon.js";
import { GroupTypeIcon } from "../../../../shared/atoms/icons/GroupTypeIcon.js";
import type { CatalogViewIconId } from "../../../../../utils/catalog/viewOptions.js";

export function resolveViewIcon(
  id?: CatalogViewIconId,
): React.ElementType<{ size?: number }> {
  return id === "group-type" ? GroupTypeIcon : GroupFlatIcon;
}
