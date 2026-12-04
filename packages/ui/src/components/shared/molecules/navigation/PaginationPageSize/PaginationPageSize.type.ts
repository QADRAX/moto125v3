import type { SlotableComponentProps } from "../../../../../types/slots.js";
import type { MenuSurfaceAnchorSide } from "../../../../../hooks/useMenuSurfaceAnchor.js";
import type { PaginationPageSizeSlotMap } from "./PaginationPageSize.styles.js";

export type PaginationPageSizeLabels = {
  /** Field / aria label, e.g. "Per page". */
  pageSize?: string;
  /**
   * Trigger copy with `{size}`, e.g. "{size} per page".
   * Falls back to `"{size} {pageSize}"`.
   */
  pageSizeValue?: string;
};

export type PaginationPageSizeOwnProps = {
  value: number;
  options?: readonly number[];
  onChange: (pageSize: number) => void;
  labels?: PaginationPageSizeLabels;
  /** Bottom dock → `up` (default). */
  anchorSide?: MenuSurfaceAnchorSide;
};

export type PaginationPageSizeProps = PaginationPageSizeOwnProps &
  SlotableComponentProps<PaginationPageSizeSlotMap>;
