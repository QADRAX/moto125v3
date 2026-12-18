"use client";

import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { HiddenField } from "../../../../shared/atoms/forms/HiddenField/HiddenField.js";
import { Form } from "../../../../shared/atoms/layout/Form/Form.js";
import { MenuOption } from "../../../../shared/atoms/navigation/MenuOption/MenuOption.js";
import { MenuOptionCheck } from "../../../../shared/atoms/navigation/MenuOptionCheck/MenuOptionCheck.js";
import { MenuOptionLabel } from "../../../../shared/atoms/navigation/MenuOptionLabel/MenuOptionLabel.js";
import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import { VisuallyHidden } from "../../../../shared/atoms/typography/VisuallyHidden/VisuallyHidden.js";
import { FilterBarPanel } from "../../../molecules/catalog/FilterBarPanel/FilterBarPanel.js";
import type { CatalogFilterBarProps } from "./CatalogFilterBar.type.js";

/** Common chrome for Article / Brand / Moto / TaxonomyNav filter bars. */
export function CatalogFilterBar({
  children,
  embedded = false,
  hiddenForm,
  discontinuedToggle,
  onClear,
  summary,
}: CatalogFilterBarProps) {
  const m = useUiMessages();

  return (
    <FilterBarPanel
      embedded={embedded}
      menuLabel={m.catalog.filtersToggle}
      aria-label={m.catalog.filtersAria}
    >
      {hiddenForm ? (
        <VisuallyHidden aria-hidden>
          <Form action={hiddenForm.action} method="get">
            {Object.entries(hiddenForm.fields).map(([name, value]) => (
              <HiddenField key={name} name={name} value={value} />
            ))}
          </Form>
        </VisuallyHidden>
      ) : null}
      {discontinuedToggle ? (
        <MenuOption
          selected={discontinuedToggle.checked}
          density="compact"
          onClick={discontinuedToggle.onToggle}
        >
          <MenuOptionCheck checked={discontinuedToggle.checked} />
          <MenuOptionLabel>{m.catalog.showDiscontinued}</MenuOptionLabel>
        </MenuOption>
      ) : null}
      {children}
      {onClear ? (
        <MenuOption density="compact" onClick={onClear}>
          <MenuOptionLabel>{m.catalog.clearFilters}</MenuOptionLabel>
        </MenuOption>
      ) : null}
      {summary && !embedded ? (
        <Text
          component="div"
          variant="caption"
          opacity="muted"
          px="md"
          py="sm"
          mb="none"
          role="presentation"
        >
          {summary}
        </Text>
      ) : null}
    </FilterBarPanel>
  );
}
