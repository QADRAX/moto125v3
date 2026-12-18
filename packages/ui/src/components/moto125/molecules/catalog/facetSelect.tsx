import { FacetIcon } from "../../../shared/atoms/media/FacetIcon/FacetIcon.js";
import type { FacetIconVariant } from "../../../shared/atoms/media/FacetIcon/FacetIcon.type.js";
import type { SelectOption } from "../../../shared/molecules/forms/Select/Select.type.js";
import type { FacetOption } from "../../../../utils/catalog/types.js";

/** Facet options → Select options (disabled when empty, optional facet icon). */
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
    startAdornment: iconsOn ? (
      <FacetIcon
        iconUrl={o.iconUrl}
        powertrainValue={powertrainIcons ? o.value : undefined}
        label={o.label}
        size="sm"
        variant={powertrainIcons ? "tile" : iconVariant}
      />
    ) : undefined,
  }));
}
