"use client";

import * as React from "react";
import { Nav } from "../../../../generic/atoms/layout/Nav/Nav.js";
import { List } from "../../../../generic/atoms/layout/List/List.js";
import { ListItem } from "../../../../generic/atoms/layout/ListItem/ListItem.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import { useUi } from "../../../../../contexts/UiProvider/UiProvider.js";
import { NavDropdown } from "../NavDropdown/NavDropdown.js";
import { HeaderSearch } from "../HeaderSearch/HeaderSearch.js";
import type { HeaderNavProps } from "./HeaderNav.type.js";

export function HeaderNav({
  items,
  align = "center",
  showSearch = true,
  onSearch,
}: HeaderNavProps) {
  const { Link } = useUi();

  return (
    <Nav variant="header">
      <List
        gap="md"
        direction="row"
        wrap
        align="center"
        justify={align === "center" ? "center" : "start"}
      >
        {items.map((item) =>
          item.children?.length ? (
            <NavDropdown key={item.key} label={item.label} items={item.children} />
          ) : (
            <ListItem key={item.key}>
              <Anchor
                component={Link}
                href={item.href!}
                variant="navItem"
                tone="inherit"
                transition="colors"
              >
                <Stack direction="row" align="center" gap="none">
                  {item.label}
                </Stack>
              </Anchor>
            </ListItem>
          ),
        )}
        {showSearch ? <HeaderSearch onSearch={onSearch} /> : null}
      </List>
    </Nav>
  );
}
