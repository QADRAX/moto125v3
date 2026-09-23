import type * as React from "react";
import type { AnchorProps } from "../../atoms/Anchor/Anchor.type.js";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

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
