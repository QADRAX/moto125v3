import type * as React from "react";
import type { ActiveFilterChipItem } from "../ActiveFilterChips/ActiveFilterChips.type.js";
import type { UiLinkComponent } from "../../../../../types/link.js";

export type CatalogFilterBarProps = {
  /** Form GET action (pathname). Ignored in interactive mode. */
  action?: string;
  searchName?: string;
  searchDefaultValue?: string;
  /** Controlled search value (interactive mode). */
  searchValue?: string;
  onSearchValueChange?: (value: string) => void;
  /** Interactive search submit (takes precedence over GET form). */
  onSearchSubmit?: (value: string) => void;
  searchPlaceholder?: string;
  searchAriaLabel?: string;
  submitLabel?: string;
  hiddenFields?: Record<string, string>;
  activeToggle?: {
    checked: boolean;
    label: string;
    href?: string;
    onChange?: (checked: boolean) => void;
  };
  chips?: ActiveFilterChipItem[];
  clearHref?: string;
  onClear?: () => void;
  clearLabel?: string;
  resultSummary?: string;
  children?: React.ReactNode;
  /** Host link for toggle href mode. Defaults to `"a"`. */
  Link?: UiLinkComponent | "a";
};
