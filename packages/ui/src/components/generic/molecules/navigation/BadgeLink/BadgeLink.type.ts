import type * as React from "react";
import type { VariantProps } from "class-variance-authority";
import type { badgeVariants } from "../../../atoms/feedback/Badge/Badge.variants.js";
import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";
import type { BadgeLinkSlotMap } from "./BadgeLink.styles.js";

/**
 * Props for {@link BadgeLink}: badge-styled navigation link.
 */
export type BadgeLinkOwnProps = VariantProps<typeof badgeVariants> & {
  href: string;
  children: React.ReactNode;
  className?: string;
};

export type BadgeLinkProps = BadgeLinkOwnProps &
  CreateSlotsAndSlotProps<BadgeLinkSlotMap>;
