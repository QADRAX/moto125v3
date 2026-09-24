import type { NavMenuLink } from "../../organisms/header/navModel.js";

export type NavDropdownProps = {
  label: string;
  items: NavMenuLink[];
  className?: string;
};
