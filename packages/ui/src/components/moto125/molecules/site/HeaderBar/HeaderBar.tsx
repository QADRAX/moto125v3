"use client";

import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { useMinBreakpoint } from "../../../../../hooks/useMinBreakpoint.js";
import { getRevealLayerStyle } from "../../../../../utils/responsiveReveal.js";
import { MobileHeaderBar } from "../MobileHeaderBar/MobileHeaderBar.js";
import { HeaderBrand } from "../HeaderBrand/HeaderBrand.js";
import { HeaderNav } from "../HeaderNav/HeaderNav.js";
import type { HeaderBarProps } from "./HeaderBar.type.js";

/**
 * Shared header bar content: mobile hamburger row + desktop brand/nav.
 * Layers crossfade with the same inline opacity recipe as Breadcrumbs so
 * Motos/Marcas/Artículos actually fade on window resize (no display:none flicker).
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
  Link,
  searchLabels,
  navLabels,
  mobileLabels,
}: HeaderBarProps) {
  const mdUp = useMinBreakpoint("md");

  return (
    <Container variant="page">
      <Box position="relative" height="lg" width="full" bg="white">
        <Box style={getRevealLayerStyle(!mdUp)} aria-hidden={mdUp || undefined}>
          <MobileHeaderBar
            siteName={siteName}
            logoUrl={logoUrl}
            logoAlt={logoAlt}
            menuOpen={menuOpen}
            onOpenMenu={onOpenMenu ?? (() => undefined)}
            labels={mobileLabels}
            Link={Link}
          />
        </Box>

        <Box style={getRevealLayerStyle(mdUp)} aria-hidden={mdUp ? undefined : true}>
          <Stack
            direction="row"
            align="center"
            justify="between"
            gap="md"
            height="lg"
            width="full"
          >
            <HeaderBrand
              siteName={siteName}
              logoUrl={logoUrl}
              logoAlt={logoAlt}
              size="bar"
              Link={Link}
            />
            <HeaderNav
              items={navItems}
              align="end"
              showSearch={showSearch}
              onSearch={onSearch}
              Link={Link}
              searchLabels={searchLabels}
              navLabels={navLabels}
            />
          </Stack>
        </Box>
      </Box>
    </Container>
  );
}
