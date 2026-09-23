import * as React from "react";
import { Box } from "../../atoms/Box/Box.js";
import { Anchor } from "../../atoms/Anchor/Anchor.js";
import { Image } from "../../atoms/Image/Image.js";
import { Text } from "../../atoms/Text/Text.js";
import { cn } from "../../../../utils/cn.js";
import type { SiteHeaderProps, SiteNavItem } from "./SiteHeader.type.js";

function NavItemView({
  item,
  Link,
}: {
  item: SiteNavItem;
  Link: React.ElementType;
}) {
  if ("href" in item) {
    return (
      <Link
        href={item.href}
        className="font-heading font-bold uppercase text-lg hover:bg-black/5 px-3 py-1.5 transition"
      >
        {item.label}
      </Link>
    );
  }
  return (
    <Box className="relative group">
      <Text
        component="span"
        className="font-heading font-bold uppercase text-lg px-3 py-1.5 cursor-default"
      >
        {item.label}
      </Text>
      <Box className="hidden group-hover:flex flex-col absolute top-full left-0 bg-[var(--color-surface)] border border-[var(--color-border)] shadow-[var(--shadow-md)] min-w-[12rem] z-20">
        {item.children.map((child) => (
          <Link
            key={child.key}
            href={child.href}
            className="px-3 py-2 text-sm hover:bg-[var(--color-surface-2)] hover-primary"
          >
            {child.label}
          </Link>
        ))}
      </Box>
    </Box>
  );
}

export function SiteHeader({
  siteName,
  logoUrl,
  logoAlt,
  navItems = [],
  searchSlot,
  className,
  classes,
  slots,
  slotProps,
}: SiteHeaderProps) {
  const Root = slots?.root ?? Box;
  const Link = slots?.link ?? Anchor;

  return (
    <Root
      component="header"
      {...slotProps?.root}
      className={cn(
        "z-50 bg-white border-b-[3px] border-[var(--color-primary)] mx-auto max-w-page px-4 sm:px-6",
        classes?.root,
        className,
        slotProps?.root?.className,
      )}
    >
      <Box className="flex items-center justify-between gap-4 py-3">
        <Link href="/" className={cn("flex items-center gap-3", classes?.brand)}>
          {logoUrl ? (
            <Image src={logoUrl} alt={logoAlt ?? siteName} className="h-10 w-auto" />
          ) : (
            <Text component="span" className="font-heading font-bold text-xl text-[var(--color-heading)]">
              {siteName}
            </Text>
          )}
        </Link>
        {searchSlot}
      </Box>
      {navItems.length > 0 ? (
        <Box
          component="nav"
          className={cn(
            "hidden md:flex flex-wrap items-center justify-center gap-2 sm:gap-4 border-t border-[var(--color-border)] mt-3 sm:mt-4 pb-2",
            classes?.nav,
          )}
        >
          {navItems.map((item) => (
            <NavItemView key={item.key} item={item} Link={Link} />
          ))}
        </Box>
      ) : null}
    </Root>
  );
}
