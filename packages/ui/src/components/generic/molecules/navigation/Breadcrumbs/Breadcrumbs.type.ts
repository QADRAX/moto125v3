import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";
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
  className?: string;
};

export type BreadcrumbsProps = BreadcrumbsOwnProps &
  CreateSlotsAndSlotProps<BreadcrumbsSlotMap>;
