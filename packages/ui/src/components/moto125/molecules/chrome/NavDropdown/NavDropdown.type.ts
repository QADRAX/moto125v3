import type { NavMenuLink } from "../../../../../moto125/nav/navModel.js";

/**
 * Props for {@link NavDropdown}: desktop nav flyout built from generic Menu atoms.
 */
export type NavDropdownProps = {
  /** Trigger label (shown uppercase). */
  label: string;
  items: NavMenuLink[];
  className?: string;
};
