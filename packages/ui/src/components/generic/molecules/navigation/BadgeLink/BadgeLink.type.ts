import type * as React from "react";
import type { VariantProps } from "class-variance-authority";
import type { AnchorProps } from "../../../atoms/actions/Anchor/Anchor.type.js";
import type { badgeVariants } from "../../../atoms/feedback/Badge/Badge.variants.js";

/**
 * Props for {@link BadgeLink}: badge-styled navigation link.
 */
export type BadgeLinkOwnProps = VariantProps<typeof badgeVariants> & {
  href: string;
  children: React.ReactNode;
  className?: string;
  classes?: { root?: string };
  slots?: { link?: React.ElementType };
  slotProps?: { link?: AnchorProps };
};

export type BadgeLinkProps = BadgeLinkOwnProps;
