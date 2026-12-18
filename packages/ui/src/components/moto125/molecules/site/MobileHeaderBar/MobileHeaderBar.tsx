"use client";

import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { Button } from "../../../../shared/atoms/actions/Button/Button.js";
import { HeaderBrand } from "../HeaderBrand/HeaderBrand.js";
import { HeaderSearch } from "../HeaderSearch/HeaderSearch.js";
import { MenuIcon } from "../../../../shared/atoms/icons/MenuIcon.js";
import type { MobileHeaderBarProps } from "./MobileHeaderBar.type.js";

export function MobileHeaderBar({
  siteName,
  logoUrl,
  logoAlt,
  menuOpen,
  onOpenMenu,
  labels,
  showSearch = false,
  searchLabels,
  searchOpen,
  onOpenSearch,
  Link,
}: MobileHeaderBarProps) {
  return (
    <Stack
      direction="row"
      align="center"
      justify="between"
      gap="none"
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
      <Stack direction="row" align="center" gap="xs">
        {showSearch && searchLabels ? (
          <HeaderSearch
            labels={searchLabels}
            open={searchOpen}
            onOpen={onOpenSearch}
          />
        ) : null}
        <Button
          type="button"
          variant="text"
          color="inherit"
          size="icon"
          aria-label={labels.openMenu}
          aria-controls="mobile-drawer"
          aria-expanded={menuOpen}
          onClick={onOpenMenu}
        >
          <MenuIcon />
        </Button>
      </Stack>
    </Stack>
  );
}
