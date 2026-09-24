"use client";

import { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { MobileHeaderBar } from "../MobileHeaderBar/MobileHeaderBar.js";
import { HeaderBrand } from "../HeaderBrand/HeaderBrand.js";
import { HeaderNav } from "../HeaderNav/HeaderNav.js";
import type { HeaderBarProps } from "./HeaderBar.type.js";

/**
 * Shared header bar content: mobile hamburger row + desktop brand/nav.
 * Shell chrome (sticky, compact CSS class) lives on {@link MainHeader} / {@link CompactHeader}.
 */
export function HeaderBar({
  siteName,
  logoUrl,
  logoAlt,
  navItems = [],
  menuOpen = false,
  onOpenMenu,
  onSearch,
  showSearch = true,
  className,
}: HeaderBarProps) {
  return (
    <Container variant="page" className={className}>
      <Box sx={{ visibleUntil: "md" }}>
        <MobileHeaderBar
          siteName={siteName}
          logoUrl={logoUrl}
          logoAlt={logoAlt}
          menuOpen={menuOpen}
          onOpenMenu={onOpenMenu ?? (() => undefined)}
        />
      </Box>

      <Box sx={{ visibleFrom: "md", width: "full" }}>
        <Stack direction="row" align="center" gap="md" sx={{ height: "lg" }}>
          <HeaderBrand
            siteName={siteName}
            logoUrl={logoUrl}
            logoAlt={logoAlt}
            size="bar"
          />
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <HeaderNav
              items={navItems}
              align="center"
              showSearch={showSearch}
              onSearch={onSearch}
            />
          </Box>
        </Stack>
      </Box>
    </Container>
  );
}
