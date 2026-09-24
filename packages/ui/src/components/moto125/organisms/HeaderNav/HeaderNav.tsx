"use client";

import * as React from "react";
import { Box } from "../../../generic/atoms/Box/Box.js";
import { Anchor } from "../../../generic/atoms/Anchor/Anchor.js";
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
    <Box component="nav" variant="navRoot" className={cn(className)}>
      <Box
        component="ul"
        variant={align === "center" ? "navListCenter" : "navListStart"}
      >
        {items.map((item) =>
          item.children?.length ? (
            <NavDropdown key={item.key} label={item.label} items={item.children} />
          ) : (
            <Box component="li" key={item.key}>
              <Anchor component={Link} href={item.href!} variant="navItem">
                {item.label}
              </Anchor>
            </Box>
          ),
        )}
        {showSearch ? <HeaderSearch onSearch={onSearch} /> : null}
      </Box>
    </Box>
  );
}
