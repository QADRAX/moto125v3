import * as React from "react";
import { Anchor } from "../../atoms/Anchor/Anchor.js";
import { badgeVariants } from "../../atoms/Badge/Badge.util.js";
import { cn } from "../../../../utils/cn.js";
import type { BadgeLinkProps } from "./BadgeLink.type.js";

export function BadgeLink({
  href,
  children,
  variant,
  color,
  className,
  classes,
  slots,
  slotProps,
}: BadgeLinkProps) {
  const Link = slots?.link ?? Anchor;

  return (
    <Link
      href={href}
      {...slotProps?.link}
      className={cn(
        badgeVariants({ variant, color }),
        classes?.root,
        className,
        slotProps?.link?.className,
      )}
    >
      {children}
    </Link>
  );
}
