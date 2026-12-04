import type { SlotableComponentProps } from "../../../../../types/slots.js";
import type { BreadcrumbsSlotMap } from "./Breadcrumbs.styles.js";

/** Single crumb in a trail; last item may omit `href` (current page). */
export type BreadcrumbItem = {
  label: string;
  href?: string;
};

/**
 * Props for {@link Breadcrumbs}: accessible breadcrumb navigation.
 */
export type BreadcrumbsOwnProps = {
  items: BreadcrumbItem[];
  /** Nav aria-label (pass from moto125). Default: "Breadcrumb". */
  ariaLabel?: string;
};

export type BreadcrumbsProps = BreadcrumbsOwnProps &
  SlotableComponentProps<BreadcrumbsSlotMap>;
