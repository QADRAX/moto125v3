import type { CatalogBrowseSortConfig } from "../../../../../utils/catalog/browseChrome.js";
import type { MenuSurfaceOwnProps } from "../../../../generic/atoms/navigation/MenuSurface/MenuSurface.type.js";

export type ArticleTypeMenuOption = {
  value: string;
  label: string;
};

export type ArticleTypeMenuProps = {
  label: string;
  value: string;
  options: ArticleTypeMenuOption[];
  onChange: (value: string) => void;
  /** Value treated as “no custom scope” (icon inactive). Defaults to `"all"` or first option. */
  defaultValue?: string;
  placement?: MenuSurfaceOwnProps["placement"];
};

/** Re-export shape alignment with other dock menus. */
export type ArticleTypeMenuConfig = Pick<
  CatalogBrowseSortConfig,
  "value" | "onChange" | "defaultValue"
> & {
  options: ArticleTypeMenuOption[];
};
