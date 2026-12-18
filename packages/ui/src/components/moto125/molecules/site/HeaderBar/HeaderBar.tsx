"use client";

import { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import { Container } from "../../../../shared/atoms/layout/Container/Container.js";
import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { useMinBreakpoint } from "../../../../../hooks/useMinBreakpoint.js";
import { MobileHeaderBar } from "../MobileHeaderBar/MobileHeaderBar.js";
import { HeaderBrand } from "../HeaderBrand/HeaderBrand.js";
import { HeaderNav } from "../HeaderNav/HeaderNav.js";
import type { HeaderBarProps } from "./HeaderBar.type.js";

/**
 * Shared header bar content: mobile hamburger row + desktop brand/nav.
 * Visibility is CSS media-query driven (no SSR small→xl flash). Crossfade on
 * resize after `data-ui-mq-motion` arms (see MqMotionGate).
 */
export function HeaderBar({
  siteName,
  logoUrl,
  logoAlt,
  navItems = [],
  menuOpen = false,
  onOpenMenu,
  onOpenSearch,
  searchOpen,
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
        <Box
          data-ui-mq-layer="until-md"
          aria-hidden={mdUp || undefined}
          inert={mdUp}
        >
          <MobileHeaderBar
            siteName={siteName}
            logoUrl={logoUrl}
            logoAlt={logoAlt}
            menuOpen={menuOpen}
            onOpenMenu={onOpenMenu ?? (() => undefined)}
            labels={mobileLabels}
            showSearch={showSearch}
            searchLabels={searchLabels}
            searchOpen={searchOpen}
            onOpenSearch={onOpenSearch}
            Link={Link}
          />
        </Box>

        <Box
          data-ui-mq-layer="from-md"
          aria-hidden={mdUp ? undefined : true}
          inert={!mdUp}
        >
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
              onOpenSearch={onOpenSearch}
              searchOpen={searchOpen}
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
