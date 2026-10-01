"use client";

import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Button } from "../../../../generic/atoms/actions/Button/Button.js";
import { HeaderBrand } from "../HeaderBrand/HeaderBrand.js";
import { MenuIcon } from "../../../../generic/atoms/icons/MenuIcon.js";
import type { MobileHeaderBarProps } from "./MobileHeaderBar.type.js";

export function MobileHeaderBar({
  siteName,
  logoUrl,
  logoAlt,
  menuOpen,
  onOpenMenu,
  labels,
  Link,
}: MobileHeaderBarProps) {
  return (
    <Stack
      direction="row"
      align="center"
      justify="between"
      gap="none"
      height="lg"
      bg="white"
      px="md"
    >
      <HeaderBrand
        siteName={siteName}
        logoUrl={logoUrl}
        logoAlt={logoAlt}
        size="bar"
        Link={Link}
      />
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
  );
}
