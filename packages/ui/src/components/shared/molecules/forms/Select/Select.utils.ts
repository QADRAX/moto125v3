import { normalizeSearchText } from "../../../../../utils/catalog/normalize.js";
import type { SelectOption } from "./Select.type.js";

export function normalizeSelectValue(
  value: string | string[] | undefined,
  multiple: boolean,
): string[] {
  if (value == null) return [];
  if (multiple) return Array.isArray(value) ? value : [value];
  return Array.isArray(value) ? value.slice(0, 1) : [value];
}

export function filterSelectOptions(
  options: SelectOption[],
  query: string,
  searchable: boolean,
): SelectOption[] {
  if (!searchable) return options;
  const needle = normalizeSearchText(query);
  if (!needle) return options;
  return options.filter(
    (o) =>
      normalizeSearchText(o.label).includes(needle) ||
      normalizeSearchText(o.value).includes(needle),
  );
}

export function toggleSelectValue(
  selected: string[],
  nextValue: string,
  multiple: boolean,
): string | string[] | undefined {
  const set = new Set(selected);
  if (!multiple) {
    return set.has(nextValue) ? undefined : nextValue;
  }
  if (set.has(nextValue)) set.delete(nextValue);
  else set.add(nextValue);
  const arr = Array.from(set);
  return arr.length ? arr : undefined;
}
