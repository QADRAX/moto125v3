import type { CatalogBrowseViewConfig } from "../../../../generic/molecules/layout/CatalogBrowseLayout/CatalogBrowseLayout.type.js";
import type { MenuSurfaceOwnProps } from "../../../../generic/atoms/navigation/MenuSurface/MenuSurface.type.js";

export type ViewMenuProps = CatalogBrowseViewConfig & {
  label: string;
  layoutSectionLabel?: string;
  placement?: MenuSurfaceOwnProps["placement"];
};
