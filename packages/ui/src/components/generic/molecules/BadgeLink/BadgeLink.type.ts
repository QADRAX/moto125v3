import type * as React from "react";
import type { VariantProps } from "class-variance-authority";
import type { AnchorProps } from "../../atoms/Anchor/Anchor.type.js";
import type { badgeVariants } from "../../atoms/Badge/Badge.variants.js";

export type BadgeLinkOwnProps = VariantProps<typeof badgeVariants> & {
  href: string;
  children: React.ReactNode;
  className?: string;
  classes?: { root?: string };
  slots?: { link?: React.ElementType };
  slotProps?: { link?: AnchorProps };
};

export type BadgeLinkProps = BadgeLinkOwnProps;
