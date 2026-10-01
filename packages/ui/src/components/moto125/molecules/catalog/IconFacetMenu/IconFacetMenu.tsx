"use client";

import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import {
  IconFacetMenu as GenericIconFacetMenu,
  type IconFacetMenuProps,
} from "../../../../generic/molecules/forms/IconFacetMenu/IconFacetMenu.js";

export type { IconFacetMenuProps } from "../../../../generic/molecules/forms/IconFacetMenu/IconFacetMenu.type.js";

/** moto125 binder — injects catalog facet chrome copy. */
export function IconFacetMenu(props: IconFacetMenuProps) {
  const m = useUiMessages();
  return (
    <GenericIconFacetMenu
      {...props}
      searchPlaceholder={
        props.searchPlaceholder ?? m.catalog.facetSearchPlaceholder
      }
      openFacetAria={props.openFacetAria ?? m.catalog.openFacet}
      selectedCountLabel={
        props.selectedCountLabel ?? m.catalog.selectedCount
      }
      searchEmptyLabel={
        props.searchEmptyLabel ?? m.catalog.facetSearchEmpty
      }
    />
  );
}
