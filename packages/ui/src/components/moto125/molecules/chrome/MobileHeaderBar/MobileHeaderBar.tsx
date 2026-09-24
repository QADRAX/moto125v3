"use client";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";

import * as React from "react";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Button } from "../../../../generic/atoms/actions/Button/Button.js";
import { HeaderBrand } from "../HeaderBrand/HeaderBrand.js";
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
  const m = useUiMessages();
  return (
    <Stack
      direction="row"
      align="center"
      justify="between"
      gap="none"
      sx={{
        height: "lg",
        px: "md",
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
    </Stack>
  );
}
