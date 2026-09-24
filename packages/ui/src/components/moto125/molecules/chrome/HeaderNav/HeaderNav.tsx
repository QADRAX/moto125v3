"use client";

import * as React from "react";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import { useUi } from "../../../../../contexts/UiProvider/UiProvider.js";
import { NavDropdown } from "../NavDropdown/NavDropdown.js";
import { HeaderSearch } from "../HeaderSearch/HeaderSearch.js";
import { cn } from "../../../../../utils/cn.js";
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
      sx={{
        font: "heading",
        fontWeight: "bold",
        fontSize: "lg",
        textTransform: "uppercase",
        leading: "none",
        tracking: "wide",
        color: "heading",
      }}
      className={cn(className)}
    >
      <Stack
        component="ul"
        direction="row"
        wrap
        align="center"
        gap="md"
        justify={align === "center" ? "center" : "start"}
        sx={{
          m: "none",
          p: "none",
          listStyle: "none",
        }}
      >
        {items.map((item) =>
          item.children?.length ? (
            <NavDropdown key={item.key} label={item.label} items={item.children} />
          ) : (
            <Box component="li" key={item.key}>
              <Anchor
                component={Link}
                href={item.href!}
                variant="inherit"
                sx={{
                  px: "md",
                  py: "xs",
                  hoverBg: "subtle",
                  transition: "colors",
                  noUnderline: true,
                  color: "inherit",
                  leading: "none",
                }}
              >
                <Stack direction="row" align="center" gap="none">
                  {item.label}
                </Stack>
              </Anchor>
            </Box>
          ),
        )}
        {showSearch ? <HeaderSearch onSearch={onSearch} /> : null}
      </Stack>
    </Box>
  );
}
