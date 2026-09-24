import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import { NavDropdown } from "../NavDropdown/NavDropdown.js";
import { HeaderSearch } from "../HeaderSearch/HeaderSearch.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const headerNavSlotComponents = {
  root: Box,
  list: Box,
  link: Anchor,
  dropdown: NavDropdown,
  search: HeaderSearch,
} as const;

export type HeaderNavSlotMap = typeof headerNavSlotComponents;

export const headerNavSlotPropsDefaults = {
  root: {
    component: "nav" as const,
    sx: {
      font: "heading",
      fontWeight: "bold",
      fontSize: "lg",
      textTransform: "uppercase",
      leading: "none",
      tracking: "wide",
      color: "heading",
    },
  },
  list: {
    component: "ul" as const,
    sx: {
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      gap: "md",
      m: "none",
      p: "none",
      listStyle: "none",
    },
  },
  link: {
    variant: "inherit" as const,
    sx: {
      px: "md",
      py: "xs",
      hoverBg: "subtle",
      transition: "colors",
      noUnderline: true,
      color: "inherit",
      display: "inlineFlex",
      alignItems: "center",
      leading: "none",
    },
  },
} satisfies SlotPropsOf<HeaderNavSlotMap>;

export const headerNavStyles = {
  slots: headerNavSlotComponents,
  slotProps: headerNavSlotPropsDefaults,
} as const satisfies SlotStyleConfig<HeaderNavSlotMap>;
