"use client";

import * as React from "react";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Button } from "../../../../generic/atoms/actions/Button/Button.js";
import { HeaderBrand } from "../../../molecules/chrome/HeaderBrand/HeaderBrand.js";
import { MenuIcon } from "../../../../generic/atoms/icons/MenuIcon.js";
import { cn } from "../../../../../utils/cn.js";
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
      sx={{
        height: "header",
        px: "md",
        display: "flex",
        alignItems: "center",
        justifyContent: "between",
        bg: "white",
      }}
      className={cn(className)}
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
        size="icon"
        sx={{
          bg: "white",
          hoverBg: "subtle",
          border: "none",
          cursor: "pointer",
        }}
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
