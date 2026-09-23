import * as React from "react";
import { Box } from "../../atoms/Box/Box.js";
import { Anchor } from "../../atoms/Anchor/Anchor.js";
import { Text } from "../../atoms/Text/Text.js";
import { cn } from "../../../../utils/cn.js";
import type { BreadcrumbsProps } from "./Breadcrumbs.type.js";

export function Breadcrumbs({
  items,
  className,
  classes,
  slots,
  slotProps,
}: BreadcrumbsProps) {
  const Link = slots?.link ?? Anchor;

  return (
    <Box
      component="nav"
      aria-label="Breadcrumb"
      className={cn("text-sm", classes?.root, className)}
    >
      <Box component="ol" className="flex flex-wrap items-center gap-2 list-none m-0 p-0">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <Box
              component="li"
              key={`${item.label}-${index}`}
              className={cn("flex items-center gap-2", classes?.item)}
            >
              {index > 0 ? (
                <Text
                  component="span"
                  variant="muted"
                  className={cn("select-none", classes?.separator)}
                >
                  /
                </Text>
              ) : null}
              {item.href && !isLast ? (
                <Link href={item.href} {...slotProps?.link}>
                  {item.label}
                </Link>
              ) : (
                <Text component="span" className="text-[var(--color-heading)]">
                  {item.label}
                </Text>
              )}
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
