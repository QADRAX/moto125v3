"use client";

import * as React from "react";
import { List } from "../../../../generic/atoms/layout/List/List.js";
import { ListItem } from "../../../../generic/atoms/layout/ListItem/ListItem.js";
import { Show } from "../../../../generic/atoms/layout/Show/Show.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Aside } from "../../../../generic/atoms/layout/Aside/Aside.js";
import { Nav } from "../../../../generic/atoms/layout/Nav/Nav.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { Button } from "../../../../generic/atoms/actions/Button/Button.js";
import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import { Overlay } from "../../../../generic/atoms/feedback/Overlay/Overlay.js";
import { useUi } from "../../../../../contexts/UiProvider/UiProvider.js";
import { Portal } from "../../../../generic/atoms/feedback/Portal/Portal.js";
import { HeaderBrand } from "../../../molecules/chrome/HeaderBrand/HeaderBrand.js";
import { CloseIcon } from "../../../../generic/atoms/icons/CloseIcon.js";
import { SearchIcon } from "../../../../generic/atoms/icons/SearchIcon.js";
import type { MobileDrawerProps } from "./MobileDrawer.type.js";

export function MobileDrawer({
  open,
  onClose,
  siteName,
  logoUrl,
  logoAlt,
  items,
  searchHref = "/buscar",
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
        <Show until="md">
          <Overlay
            variant="backdrop"
            open
            onClose={onClose}
            zIndex="drawer"
            aria-hidden="true"
          />
        </Show>
      ) : null}

      <Aside
        id="mobile-drawer"
        variant="drawer"
        open={open}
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
          height="lg"
          border="default"
          px="md"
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

        <Nav variant="drawer">
          <List gap="xs">
            <ListItem>
              <Anchor
                component={Link}
                href={searchHref}
                variant="menuItem"
                tone="inherit"
                onClick={onClose}
              >
                <Stack direction="row" align="center" gap="sm">
                  <SearchIcon />
                  Buscar
                </Stack>
              </Anchor>
            </ListItem>
            {items.map((item) =>
              item.children?.length ? (
                <ListItem key={item.key}>
                  <Text
                    component="span"
                    variant="meta"
                    weight="semibold"
                    px="md"
                    pt="sm"
                    pb="xs"
                  >
                    {item.label}
                  </Text>
                  <List gap="none">
                    {item.children.map((c) => (
                      <ListItem key={c.key}>
                        <Anchor
                          component={Link}
                          href={c.href}
                          variant="menuItem"
                          tone="inherit"
                          onClick={onClose}
                        >
                          {c.label}
                        </Anchor>
                      </ListItem>
                    ))}
                  </List>
                </ListItem>
              ) : (
                <ListItem key={item.key}>
                  <Anchor
                    component={Link}
                    href={item.href!}
                    variant="menuItem"
                    tone="inherit"
                    onClick={onClose}
                  >
                    {item.label}
                  </Anchor>
                </ListItem>
              ),
            )}
          </List>
        </Nav>
      </Aside>
    </Portal>
  );
}
