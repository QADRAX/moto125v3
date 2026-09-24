"use client";

import * as React from "react";
import { Box } from "../../../generic/atoms/Box/Box.js";
import { Button } from "../../../generic/atoms/Button/Button.js";
import { Anchor } from "../../../generic/atoms/Anchor/Anchor.js";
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
    <Box component="li" variant="navItem" className={cn(className)}>
      <Box variant="navDropdown">
        <Button type="button" variant="navChrome">
          {(label ?? "Artículos").toUpperCase()}
          <ChevronDownIcon variant="navDropdown" />
        </Button>

        <Box variant="navDropdownPanel" tabIndex={-1}>
          <Box component="ul" variant="navDropdownList">
            {items.length > 0 ? (
              items.map((link) => (
                <Box component="li" key={link.key}>
                  <Anchor component={Link} href={link.href} variant="navMenuItem">
                    {link.label}
                  </Anchor>
                </Box>
              ))
            ) : (
              <Box component="li" variant="navDropdownEmpty">
                Sin tipos disponibles
              </Box>
            )}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
