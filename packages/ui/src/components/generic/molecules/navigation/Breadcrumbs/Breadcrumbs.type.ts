import type * as React from "react";
import type { AnchorProps } from "../../../atoms/actions/Anchor/Anchor.type.js";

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
  classes?: { root?: string; item?: string; separator?: string };
  slots?: {
    link?: React.ElementType;
  };
  slotProps?: {
    link?: AnchorProps;
  };
};

export type BreadcrumbsProps = BreadcrumbsOwnProps;
