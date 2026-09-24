"use client";

import * as React from "react";
import { Box } from "../../../generic/atoms/Box/Box.js";
import { Button } from "../../../generic/atoms/Button/Button.js";
import { HeaderBrand } from "../../molecules/HeaderBrand/HeaderBrand.js";
import { MenuIcon } from "../../../generic/atoms/icons/icons.js";
import { cn } from "../../../../utils/cn.js";
import type { MobileHeaderBarProps } from "./MobileHeaderBar.type.js";

export function MobileHeaderBar({
  siteName,
  logoUrl,
  logoAlt,
  menuOpen,
  onOpenMenu,
  className,
}: MobileHeaderBarProps) {
  return (
    <Box
      className={cn(
        "h-12 px-3 flex items-center justify-between bg-white",
        className,
      )}
    >
      <HeaderBrand
        siteName={siteName}
        logoUrl={logoUrl}
        logoAlt={logoAlt}
        size="bar"
      />
      <Button
        type="button"
        variant="text"
        className="inline-flex items-center justify-center w-10 h-10 !p-0 bg-white hover:bg-black/5"
        aria-label="Abrir menú"
        aria-controls="mobile-drawer"
        aria-expanded={menuOpen}
        onClick={onOpenMenu}
      >
        <MenuIcon />
      </Button>
    </Box>
  );
}
