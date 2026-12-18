import type { Article } from "@moto125/domain-types";
import type { UiLinkComponent } from "../../../../../types/link.js";

/** Props for one article row in the search dialog listbox. */
export type SearchSuggestionOptionOwnProps = {
  article: Article;
  /** Highlighted in the title. */
  query: string;
  /** Option id referenced by the field's `aria-activedescendant`. */
  id: string;
  active: boolean;
  onActivate: () => void;
  onSelect: () => void;
  Link?: UiLinkComponent;
};

export type SearchSuggestionOptionProps = SearchSuggestionOptionOwnProps;
