import type * as React from "react";
import type { BoxProps } from "../../atoms/Box/Box.type.js";
import type { AnchorProps } from "../../atoms/Anchor/Anchor.type.js";

export type SiteNavItem =
  | { key: string; label: string; href: string }
  | { key: string; label: string; children: Array<{ key: string; label: string; href: string }> };

export type SiteHeaderOwnProps = {
  siteName: string;
  logoUrl?: string | null;
  logoAlt?: string | null;
  navItems?: SiteNavItem[];
  searchSlot?: React.ReactNode;
  className?: string;
  classes?: { root?: string; brand?: string; nav?: string };
  slots?: { root?: React.ElementType; link?: React.ElementType };
  slotProps?: { root?: BoxProps; link?: AnchorProps };
};

export type SiteHeaderProps = SiteHeaderOwnProps;
