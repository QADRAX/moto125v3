import type { NavMenuLink } from "../../../../../moto125/nav/navModel.js";
import type { UiLinkComponent } from "../../../../../types/link.js";

/**
 * Props for {@link NavDropdown}: desktop nav flyout built from generic menu atoms.
 */
export type NavDropdownLabels = {
  empty: string;
};

export type NavDropdownOwnProps = {
  /** Trigger label (shown uppercase). */
  label: string;
  items: NavMenuLink[];
  labels: NavDropdownLabels;
  /** Host link component (default `<a>`). */
  Link?: UiLinkComponent;
};

export type NavDropdownProps = NavDropdownOwnProps;
