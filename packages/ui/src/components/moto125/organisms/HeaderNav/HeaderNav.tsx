"use client";

import * as React from "react";
import { Box } from "../../../generic/atoms/Box/Box.js";
import { useUi } from "../../../../contexts/UiProvider/UiProvider.js";
import { NavDropdown } from "../../molecules/NavDropdown/NavDropdown.js";
import { HeaderSearch } from "../../molecules/HeaderSearch/HeaderSearch.js";
import { cn } from "../../../../utils/cn.js";
import type { HeaderNavProps } from "./HeaderNav.type.js";

export function HeaderNav({
  items,
  align = "center",
  showSearch = true,
  onSearch,
  className,
}: HeaderNavProps) {
  const { Link } = useUi();

  return (
    <Box
      component="nav"
      className={cn(
        "font-heading font-bold text-lg uppercase leading-none tracking-[var(--tracking-wide-1)] text-[var(--color-heading)]",
        className,
      )}
    >
      <Box
        component="ul"
        className={cn(
          "flex flex-wrap items-center gap-2 sm:gap-4 m-0 p-0 list-none",
          align === "center" ? "justify-center" : "justify-start",
        )}
      >
        {items.map((item) =>
          item.children?.length ? (
            <NavDropdown key={item.key} label={item.label} items={item.children} />
          ) : (
            <Box component="li" key={item.key}>
              <Link
                href={item.href!}
                className="px-3 py-1.5 hover:bg-black/5 transition no-underline text-inherit inline-flex items-center leading-none"
              >
                {item.label}
              </Link>
            </Box>
          ),
        )}
        {showSearch ? <HeaderSearch onSearch={onSearch} /> : null}
      </Box>
    </Box>
  );
}
