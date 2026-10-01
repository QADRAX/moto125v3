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
 * Shell positioning (sticky / spacer) lives on {@link SiteHeader}.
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
        <Stack direction="row" align="center" gap="md" height="lg">
          <HeaderBrand
            siteName={siteName}
            logoUrl={logoUrl}
            logoAlt={logoAlt}
            size="bar"
            Link={Link}
          />
          <Stack grow minWidthZero>
            <HeaderNav
              items={navItems}
              align="center"
              showSearch={showSearch}
              onSearch={onSearch}
              Link={Link}
              searchLabels={searchLabels}
              navLabels={navLabels}
            />
          </Stack>
        </Stack>
      </Show>
    </Container>
  );
}
