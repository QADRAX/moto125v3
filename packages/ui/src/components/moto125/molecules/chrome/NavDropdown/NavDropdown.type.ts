import type { NavMenuLink } from "../../../../../moto125/nav/navModel.js";

/**
 * Props for {@link NavDropdown}: desktop nav flyout built from generic menu atoms.
 */
export type NavDropdownOwnProps = {
  /** Trigger label (shown uppercase). */
  label: string;
  items: NavMenuLink[];
};

export type NavDropdownProps = NavDropdownOwnProps;
