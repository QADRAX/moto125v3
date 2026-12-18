import type * as React from "react";

export {
  PAGE_FRAME_CHROME_HEIGHT_PX,
  PAGE_FRAME_DEFAULT_STICKY_TOP,
  PAGINATION_DOCK_HEIGHT_PX,
  PAGINATION_DOCK_OFFSET,
} from "../../../../shared/molecules/layout/PageFrame/PageFrame.constants.js";

export { normalizeCatalogBreadcrumbs } from "../../../../../utils/catalog/breadcrumbs.js";

/** Product sticky top under SiteHeader. */
export const MOTO125_BROWSE_STICKY_TOP =
  "var(--moto125-header-offset, 3.5rem)" as const;

/** Stable never-attached ref when no dock sentinel is given. */
export const EMPTY_SENTINEL_REF: React.RefObject<Element | null> = {
  current: null,
};
