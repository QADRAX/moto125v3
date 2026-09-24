import * as React from "react";
import { Box } from "../../../atoms/layout/Box/Box.js";
import { Anchor } from "../../../atoms/actions/Anchor/Anchor.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import { cn } from "../../../../../utils/cn.js";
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
    <Text
      component="nav"
      variant="caption"
      aria-label="Breadcrumb"
      className={cn(classes?.root, className)}
    >
      <Box
        component="ol"
        sx={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "sm",
          listStyle: "none",
          m: "none",
          p: "none",
        }}
      >
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <Box
              component="li"
              key={`${item.label}-${index}`}
              sx={{ display: "flex", alignItems: "center", gap: "sm" }}
              className={classes?.item}
            >
              {index > 0 ? (
                <Box
                  component="span"
                  sx={{ select: "none", color: "muted" }}
                  className={classes?.separator}
                >
                  /
                </Box>
              ) : null}
              {item.href && !isLast ? (
                <Link href={item.href} {...slotProps?.link}>
                  {item.label}
                </Link>
              ) : (
                <Box component="span" sx={{ color: "heading" }}>
                  {item.label}
                </Box>
              )}
            </Box>
          );
        })}
      </Box>
    </Text>
  );
}
