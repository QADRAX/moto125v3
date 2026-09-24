"use client";

import * as React from "react";
import { Box } from "../../../generic/atoms/Box/Box.js";
import { Button } from "../../../generic/atoms/Button/Button.js";
import { Text } from "../../../generic/atoms/Text/Text.js";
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
          variant="text"
          className="md:hidden fixed inset-0 z-[990] !p-0 bg-black/30 rounded-none"
          aria-hidden="true"
          onClick={onClose}
        />
      ) : null}

      <Box
        component="aside"
        id="mobile-drawer"
        className={cn(
          "md:hidden fixed z-[1000] inset-y-0 left-0 w-72 max-w-[85%] bg-white border-r border-[var(--color-border)] shadow-[var(--shadow-md)] flex flex-col transition-transform duration-200",
          open ? "translate-x-0" : "-translate-x-full pointer-events-none",
          className,
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Menú principal"
        aria-hidden={!open}
      >
        <Box className="h-12 flex items-center justify-between px-3 border-b border-[var(--color-border)]">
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
            className="w-10 h-10 !p-0"
            aria-label="Cerrar menú"
            onClick={onClose}
          >
            <CloseIcon className="mx-auto" />
          </Button>
        </Box>

        <Box
          component="nav"
          className="p-2 overflow-y-auto font-heading uppercase"
        >
          <Box
            component="ul"
            className="space-y-1 m-0 p-0 list-none [&_a]:uppercase [&_button]:uppercase"
          >
            <Box component="li">
              <Link
                href={searchHref}
                className="flex items-center gap-2 px-3 py-2 hover:bg-black/5 transition no-underline text-inherit"
                onClick={onClose}
              >
                <SearchIcon />
                <Text component="span" className="m-0">
                  Buscar
                </Text>
              </Link>
            </Box>
            {items.map((item) =>
              item.children?.length ? (
                <Box component="li" key={item.key}>
                  <Text
                    component="div"
                    variant="caption"
                    className="pt-2 pb-1 px-3 text-xs font-semibold uppercase tracking-wide"
                  >
                    {item.label}
                  </Text>
                  <Box component="ul" className="m-0 p-0 list-none">
                    {item.children.map((c) => (
                      <Box component="li" key={c.key}>
                        <Link
                          href={c.href}
                          className="block px-3 py-2 hover:bg-black/5 transition no-underline text-inherit"
                          onClick={onClose}
                        >
                          {c.label}
                        </Link>
                      </Box>
                    ))}
                  </Box>
                </Box>
              ) : (
                <Box component="li" key={item.key}>
                  <Link
                    href={item.href!}
                    className="block px-3 py-2 hover:bg-black/5 transition no-underline text-inherit"
                    onClick={onClose}
                  >
                    {item.label}
                  </Link>
                </Box>
              ),
            )}
          </Box>
        </Box>
      </Box>
    </Portal>
  );
}
