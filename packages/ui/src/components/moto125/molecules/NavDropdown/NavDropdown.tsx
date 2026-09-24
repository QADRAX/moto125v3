"use client";

import * as React from "react";
import { Box } from "../../../generic/atoms/Box/Box.js";
import { useUi } from "../../../../contexts/UiProvider/UiProvider.js";
import { ChevronDownIcon } from "../../../generic/atoms/icons/icons.js";
import { cn } from "../../../../utils/cn.js";
import type { NavDropdownProps } from "./NavDropdown.type.js";

/**
 * Nav dropdown — parity with moto125-ui HeaderNav/NavDropdown.
 * Trigger inherits font-heading / bold / uppercase from HeaderNav.
 * Panel keeps the same inherited type; only chrome (border/shadow) is local.
 */
export function NavDropdown({
  label,
  items,
  className,
}: NavDropdownProps) {
  const { Link } = useUi();

  return (
    <Box component="li" className={cn("relative uppercase", className)}>
      <Box className="group/dropdown relative inline-block">
        <Box
          component="button"
          type="button"
          className="px-3 py-1.5 hover:bg-black/5 transition flex items-center gap-1 leading-none focus:outline-none focus-visible:ring-2 focus-visible:ring-black/20 bg-transparent border-0 cursor-pointer"
        >
          {(label ?? "Artículos").toUpperCase()}
          <ChevronDownIcon className="size-4 shrink-0 transition-transform group-hover/dropdown:rotate-180 group-focus-within/dropdown:rotate-180" />
        </Box>

        <Box
          className="
            pointer-events-none opacity-0 translate-y-1
            group-hover/dropdown:pointer-events-auto
            group-hover/dropdown:opacity-100
            group-hover/dropdown:translate-y-0
            group-focus-within/dropdown:pointer-events-auto
            group-focus-within/dropdown:opacity-100
            group-focus-within/dropdown:translate-y-0
            z-50 transition absolute left-0 top-full mt-2 min-w-56
            border border-[var(--color-border)] bg-white shadow-[var(--shadow-md)] p-2
          "
          tabIndex={-1}
        >
          <Box
            component="ul"
            className="max-h-[60vh] overflow-auto m-0 p-0 list-none"
          >
            {items.length > 0 ? (
              items.map((link) => (
                <Box component="li" key={link.key}>
                  <Link
                    href={link.href}
                    className="block px-3 py-2 hover:bg-black/5 transition no-underline text-inherit"
                  >
                    {link.label}
                  </Link>
                </Box>
              ))
            ) : (
              <Box
                component="li"
                className="px-3 py-2 text-sm font-normal normal-case text-[#666]"
              >
                Sin tipos disponibles
              </Box>
            )}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
