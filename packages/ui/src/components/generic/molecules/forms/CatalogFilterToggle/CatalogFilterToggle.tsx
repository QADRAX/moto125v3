"use client";

import { MenuTrigger } from "../../../atoms/navigation/MenuTrigger/MenuTrigger.js";
import type { CatalogFilterToggleProps } from "./CatalogFilterToggle.type.js";

/** Square availability / facet quick filter (button or link host). */
export function CatalogFilterToggle({
  layout = "fullCenter",
  ...rest
}: CatalogFilterToggleProps) {
  return <MenuTrigger layout={layout} {...rest} />;
}
