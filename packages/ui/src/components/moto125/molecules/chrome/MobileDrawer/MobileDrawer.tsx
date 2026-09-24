"use client";

import * as React from "react";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Button } from "../../../../generic/atoms/actions/Button/Button.js";
import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import { Overlay } from "../../../../generic/atoms/feedback/Overlay/Overlay.js";
import {
  useUi,
  useUiMessages,
} from "../../../../../contexts/UiProvider/UiProvider.js";
import { Portal } from "../../../../generic/atoms/feedback/Portal/Portal.js";
import { HeaderBrand } from "../HeaderBrand/HeaderBrand.js";
import { CloseIcon } from "../../../../generic/atoms/icons/CloseIcon.js";
import { SearchIcon } from "../../../../generic/atoms/icons/SearchIcon.js";
import { cn } from "../../../../../utils/cn.js";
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
  const m = useUiMessages();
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
        <Overlay
          variant="backdrop"
          open
          onClose={onClose}
          aria-hidden="true"
          sx={{ zIndex: "drawer", visibleUntil: "md" }}
        />
      ) : null}

      <Stack
        component="aside"
        id="mobile-drawer"
        direction="column"
        gap="none"
        sx={{
          visibleUntil: "md",
          position: "fixed",
          zIndex: "overlay",
          inset: "y0",
          left: "0",
          width: "md",
          bg: "white",
          shadow: "md",
          border: "rDefault",
          transition: "transform",
          ...(open
            ? {}
            : { translate: "nFullX" as const, pointerEvents: "none" as const }),
        }}
        className={cn(className)}
        role="dialog"
        aria-modal="true"
        aria-label="Menú principal"
        aria-hidden={!open}
      >
        <Stack
          direction="row"
          align="center"
          justify="between"
          gap="none"
          sx={{
            height: "lg",
            px: "md",
            border: "bDefault",
          }}
        >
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
        </Stack>

        <Box
          component="nav"
          sx={{
            p: "sm",
            overflow: "yAuto",
            font: "heading",
            textTransform: "uppercase",
          }}
        >
          <Box
            component="ul"
            sx={{
              spaceY: "xs",
              m: "none",
              p: "none",
              listStyle: "none",
            }}
          >
            <Box component="li">
              <Anchor
                component={Link}
                href={searchHref}
                variant="inherit"
                sx={{
                  px: "md",
                  py: "sm",
                  hoverBg: "subtle",
                  transition: "colors",
                  noUnderline: true,
                  color: "inherit",
                }}
                onClick={onClose}
              >
                <Stack direction="row" align="center" gap="sm">
                  <SearchIcon />
                  Buscar
                </Stack>
              </Anchor>
            </Box>
            {items.map((item) =>
              item.children?.length ? (
                <Box component="li" key={item.key}>
                  <Box
                    sx={{
                      pt: "sm",
                      pb: "xs",
                      px: "md",
                      fontSize: "xs",
                      fontWeight: "semibold",
                      textTransform: "uppercase",
                      tracking: "wide",
                    }}
                  >
                    {item.label}
                  </Box>
                  <Box
                    component="ul"
                    sx={{ m: "none", p: "none", listStyle: "none" }}
                  >
                    {item.children.map((c) => (
                      <Box component="li" key={c.key}>
                        <Anchor
                          component={Link}
                          href={c.href}
                          variant="inherit"
                          sx={{
                            px: "md",
                            py: "sm",
                            hoverBg: "subtle",
                            transition: "colors",
                            noUnderline: true,
                            color: "inherit",
                          }}
                          onClick={onClose}
                        >
                          <Stack direction="row" align="center" gap="sm">
                            {c.label}
                          </Stack>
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
                    variant="inherit"
                    sx={{
                      px: "md",
                      py: "sm",
                      hoverBg: "subtle",
                      transition: "colors",
                      noUnderline: true,
                      color: "inherit",
                    }}
                    onClick={onClose}
                  >
                    <Stack direction="row" align="center" gap="sm">
                      {item.label}
                    </Stack>
                  </Anchor>
                </Box>
              ),
            )}
          </Box>
        </Box>
      </Stack>
    </Portal>
  );
}
