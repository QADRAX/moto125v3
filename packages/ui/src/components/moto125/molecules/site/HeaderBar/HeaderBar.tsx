"use client";

import { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import { Show } from "../../../../generic/atoms/layout/Show/Show.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { MobileHeaderBar } from "../MobileHeaderBar/MobileHeaderBar.js";
import { HeaderBrand } from "../HeaderBrand/HeaderBrand.js";
import { HeaderNav } from "../HeaderNav/HeaderNav.js";
import type { HeaderBarProps } from "./HeaderBar.type.js";

/**
 * Shared header bar content: mobile hamburger row + desktop brand/nav.
 * Desktop: brand left, nav+search right (same shell max-width as sticky docks).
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
  return (
    <Container variant="page">
      <Show until="md">
        <MobileHeaderBar
          siteName={siteName}
          logoUrl={logoUrl}
          logoAlt={logoAlt}
          menuOpen={menuOpen}
          onOpenMenu={onOpenMenu ?? (() => undefined)}
          labels={mobileLabels}
          Link={Link}
        />
      </Show>

      <Show from="md" width="full">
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
      </Show>
    </Container>
  );
}
