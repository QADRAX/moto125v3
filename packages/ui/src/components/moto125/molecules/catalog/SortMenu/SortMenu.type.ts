import type { CatalogBrowseSortConfig } from "../../../../../utils/catalog/browseChrome.js";
import type { MenuSurfaceOwnProps } from "../../../../generic/atoms/navigation/MenuSurface/MenuSurface.type.js";

export type SortMenuProps = CatalogBrowseSortConfig & {
  label: string;
  placement?: MenuSurfaceOwnProps["placement"];
};
