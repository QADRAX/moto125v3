import * as React from "react";
import { FacetIcon } from "../../../generic/atoms/media/FacetIcon/FacetIcon.js";
import type { FacetIconVariant } from "../../../generic/atoms/media/FacetIcon/FacetIcon.type.js";
import type { SelectOption } from "../../../generic/molecules/forms/Select/Select.type.js";
import type { FacetOption } from "../../../../utils/catalog/types.js";

export function mapFacetSelectOptions(
  options: FacetOption[],
  opts: {
    showIcons?: boolean;
    powertrainIcons?: boolean;
    iconVariant?: FacetIconVariant;
  } = {},
): SelectOption[] {
  const {
    showIcons = false,
    powertrainIcons = false,
    iconVariant = "plain",
  } = opts;
  const iconsOn = showIcons || powertrainIcons;

  return options.map((o) => ({
    value: o.value,
    label: o.label,
    disabled: o.count === 0,
    meta: o.meta ?? o.count,
    startAdornment:
      iconsOn && (o.iconUrl || powertrainIcons) ? (
        <FacetIcon
          iconUrl={o.iconUrl}
          powertrainValue={powertrainIcons ? o.value : undefined}
          label={o.label}
          size="lg"
          variant={powertrainIcons ? "tile" : iconVariant}
        />
      ) : undefined,
  }));
}

export function facetTriggerStart(
  options: FacetOption[],
  selected: string[] | undefined,
  opts: {
    showIcons?: boolean;
    powertrainIcons?: boolean;
    iconVariant?: FacetIconVariant;
  } = {},
): React.ReactNode {
  const {
    showIcons = false,
    powertrainIcons = false,
    iconVariant = "plain",
  } = opts;
  const iconsOn = showIcons || powertrainIcons;
  if (!iconsOn) return null;
  const selectedSet = new Set(selected ?? []);
  const preview = options.find((o) => selectedSet.has(o.value)) ?? options[0];
  if (!preview || !(powertrainIcons || preview.iconUrl)) return null;
  return (
    <FacetIcon
      iconUrl={preview.iconUrl}
      powertrainValue={powertrainIcons ? preview.value : undefined}
      label={preview.label}
      size="sm"
      variant={powertrainIcons ? "tile" : iconVariant}
    />
  );
}
