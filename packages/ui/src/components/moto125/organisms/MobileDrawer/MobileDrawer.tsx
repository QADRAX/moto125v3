"use client";

import * as React from "react";
import { Box } from "../../../generic/atoms/Box/Box.js";
import { Button } from "../../../generic/atoms/Button/Button.js";
import { Anchor } from "../../../generic/atoms/Anchor/Anchor.js";
import { useUi } from "../../../../contexts/UiProvider/UiProvider.js";
import { Portal } from "../../../generic/atoms/Portal/Portal.js";
import { HeaderBrand } from "../../molecules/HeaderBrand/HeaderBrand.js";
import { CloseIcon, SearchIcon } from "../../../generic/atoms/icons/icons.js";
import { cn } from "../../../../utils/cn.js";
import type { MobileDrawerProps } from "./MobileDrawer.type.js";

export function MobileDrawer({
  open,
  onClose,
  siteName,
  logoUrl,
  logoAlt,
  items,
  searchHref = "/buscar",
  className,
}: MobileDrawerProps) {
  const { Link } = useUi();

  React.useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <Portal>
      {open ? (
        <Button
          type="button"
          variant="drawerScrim"
          aria-hidden="true"
          onClick={onClose}
        />
      ) : null}

      <Box
        component="aside"
        id="mobile-drawer"
        variant={open ? "drawerPanel" : "drawerPanelClosed"}
        className={cn(className)}
        role="dialog"
        aria-modal="true"
        aria-label="Menú principal"
        aria-hidden={!open}
      >
        <Box variant="drawerHeader">
          <HeaderBrand
            siteName={siteName}
            logoUrl={logoUrl}
            logoAlt={logoAlt}
            size="bar"
            onNavigate={onClose}
          />
          <Button
            type="button"
            variant="outlined"
            size="icon"
            aria-label="Cerrar menú"
            onClick={onClose}
          >
            <CloseIcon />
          </Button>
        </Box>

        <Box component="nav" variant="drawerNav">
          <Box component="ul" variant="drawerList">
            <Box component="li">
              <Anchor
                component={Link}
                href={searchHref}
                variant="drawerItem"
                onClick={onClose}
              >
                <SearchIcon />
                Buscar
              </Anchor>
            </Box>
            {items.map((item) =>
              item.children?.length ? (
                <Box component="li" key={item.key}>
                  <Box variant="drawerSectionLabel">{item.label}</Box>
                  <Box component="ul" variant="unstyledList">
                    {item.children.map((c) => (
                      <Box component="li" key={c.key}>
                        <Anchor
                          component={Link}
                          href={c.href}
                          variant="drawerItem"
                          onClick={onClose}
                        >
                          {c.label}
                        </Anchor>
                      </Box>
                    ))}
                  </Box>
                </Box>
              ) : (
                <Box component="li" key={item.key}>
                  <Anchor
                    component={Link}
                    href={item.href!}
                    variant="drawerItem"
                    onClick={onClose}
                  >
                    {item.label}
                  </Anchor>
                </Box>
              ),
            )}
          </Box>
        </Box>
      </Box>
    </Portal>
  );
}
