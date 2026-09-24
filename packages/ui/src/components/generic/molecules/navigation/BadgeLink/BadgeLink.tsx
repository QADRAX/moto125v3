import * as React from "react";
import { Anchor } from "../../../atoms/actions/Anchor/Anchor.js";
import { Badge } from "../../../atoms/feedback/Badge/Badge.js";
import { cn } from "../../../../../utils/cn.js";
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
      variant="inherit"
      sx={{ noUnderline: true, display: "inlineFlex" }}
      {...slotProps?.link}
      className={cn(classes?.root, className, slotProps?.link?.className)}
    >
      <Badge variant={variant} color={color}>
        {children}
      </Badge>
    </Link>
  );
}
