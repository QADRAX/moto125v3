import type { NavMenuItem } from "../../../../../moto125/nav/navModel.js";
import type { UiLinkComponent } from "../../../../../types/link.js";
import type { HeaderSearchLabels } from "../HeaderSearch/HeaderSearch.type.js";
import type { NavDropdownLabels } from "../NavDropdown/NavDropdown.type.js";

/** Props for {@link HeaderNav}: horizontal primary navigation row. */
export type HeaderNavOwnProps = {
  items: NavMenuItem[];
  /** Align nav links within the nav row. */
  align?: "start" | "center" | "end";
  showSearch?: boolean;
  onOpenSearch?: () => void;
  searchOpen?: boolean;
  /** Host link component (default `<a>`). */
  Link?: UiLinkComponent;
  searchLabels: HeaderSearchLabels;
  navLabels: NavDropdownLabels;
};

export type HeaderNavProps = HeaderNavOwnProps;
