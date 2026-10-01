"use client";

import { Nav } from "../../../../generic/atoms/layout/Nav/Nav.js";
import { List } from "../../../../generic/atoms/layout/List/List.js";
import { ListItem } from "../../../../generic/atoms/layout/ListItem/ListItem.js";
import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import { NavDropdown } from "../NavDropdown/NavDropdown.js";
import { HeaderSearch } from "../HeaderSearch/HeaderSearch.js";
import type { HeaderNavProps } from "./HeaderNav.type.js";

export function HeaderNav({
  items,
  align = "end",
  showSearch = true,
  onSearch,
  Link,
  searchLabels,
  navLabels,
}: HeaderNavProps) {
  return (
    <Nav variant="header">
      <List
        gap="md"
        direction="row"
        wrap={false}
        align="center"
        justify={
          align === "center" ? "center" : align === "end" ? "end" : "start"
        }
      >
        {items.map((item) =>
          item.children?.length ? (
            <NavDropdown
              key={item.key}
              label={item.label}
              items={item.children}
              labels={navLabels}
              Link={Link}
            />
          ) : (
            <ListItem key={item.key}>
              <Anchor
                component={Link ?? "a"}
                href={item.href!}
                variant="navItem"
                tone="inherit"
                transition="colors"
                display="inlineFlex"
              >
                {item.label}
              </Anchor>
            </ListItem>
          ),
        )}
        {showSearch ? (
          <HeaderSearch onSearch={onSearch} labels={searchLabels} />
        ) : null}
      </List>
    </Nav>
  );
}
