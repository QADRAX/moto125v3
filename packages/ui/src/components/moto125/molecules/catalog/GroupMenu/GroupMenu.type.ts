import type { CatalogViewOption } from "../../../../../utils/catalog/viewOptions.js";
import type { MenuSurfaceOwnProps } from "../../../../generic/atoms/navigation/MenuSurface/MenuSurface.type.js";

export type GroupMenuProps = {
  label: string;
  value: string;
  options: CatalogViewOption[];
  onChange: (value: string) => void;
  /** Value treated as default (trigger inactive). Defaults to first option. */
  defaultValue?: string;
  placement?: MenuSurfaceOwnProps["placement"];
};
