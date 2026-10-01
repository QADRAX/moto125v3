import type { NavMenuItem } from "../../../../../moto125/nav/navModel.js";
import type { UiLinkComponent } from "../../../../../types/link.js";
import type { HeaderSearchLabels } from "../HeaderSearch/HeaderSearch.type.js";
import type { NavDropdownLabels } from "../NavDropdown/NavDropdown.type.js";

/** Props for {@link HeaderNav}: horizontal primary navigation row. */
export type HeaderNavOwnProps = {
  items: NavMenuItem[];
  /** Align nav links when the header is logo-only. */
  align?: "start" | "center";
  showSearch?: boolean;
  onSearch?: (query: string) => void;
  /** Host link component (default `<a>`). */
  Link?: UiLinkComponent;
  searchLabels: HeaderSearchLabels;
  navLabels: NavDropdownLabels;
};

export type HeaderNavProps = HeaderNavOwnProps;
