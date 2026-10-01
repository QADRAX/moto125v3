import type { CatalogBrowseSortConfig } from "../../../../generic/molecules/layout/CatalogBrowseLayout/CatalogBrowseLayout.type.js";
import type { MenuSurfaceOwnProps } from "../../../../generic/atoms/navigation/MenuSurface/MenuSurface.type.js";

export type SortMenuProps = CatalogBrowseSortConfig & {
  label: string;
  placement?: MenuSurfaceOwnProps["placement"];
};
