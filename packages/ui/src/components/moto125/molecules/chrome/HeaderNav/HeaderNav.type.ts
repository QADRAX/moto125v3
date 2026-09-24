import type { NavMenuItem } from "../../../../../moto125/nav/navModel.js";
import type { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import type { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import type { NavDropdown } from "../NavDropdown/NavDropdown.js";
import type { HeaderSearch } from "../HeaderSearch/HeaderSearch.js";

/** Props for {@link HeaderNav}: horizontal primary navigation row. */
export type HeaderNavOwnProps = {
  items: NavMenuItem[];
  /** Align nav links when the header is logo-only. */
  align?: "start" | "center";
  showSearch?: boolean;
  onSearch?: (query: string) => void;
  className?: string;
};

export type HeaderNavProps = HeaderNavOwnProps;
