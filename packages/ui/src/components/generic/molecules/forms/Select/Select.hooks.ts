import * as React from "react";
import { formatMessage } from "../../../../../messages/merge.js";
import { useDismissableMenu } from "../../../../../hooks/useDismissableMenu.js";
import {
  SELECT_DEFAULT_EMPTY,
  SELECT_DEFAULT_OPEN_ARIA,
  SELECT_DEFAULT_SEARCH_EMPTY,
  SELECT_DEFAULT_SEARCH_PLACEHOLDER,
  SELECT_DEFAULT_SELECTED_COUNT,
} from "./Select.constants.js";
import type { SelectOwnProps } from "./Select.type.js";
import {
  filterSelectOptions,
  normalizeSelectValue,
  toggleSelectValue,
} from "./Select.utils.js";

export function useSelectState({
  label,
  options,
  value,
  onChange,
  multiple = false,
  closeOnSelect,
  searchable = false,
  fullWidth = false,
  triggerLayout,
  triggerVariant = "facet",
  placement = "bottom",
  align,
  labels,
  renderTriggerStart,
}: SelectOwnProps) {
  const [query, setQuery] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement>(null);
  const queryRef = React.useRef(query);
  queryRef.current = query;

  const menu = useDismissableMenu({
    onClose: () => setQuery(""),
    onEscape: (e) => {
      if (!searchable || !queryRef.current.trim()) return false;
      e.preventDefault();
      setQuery("");
      inputRef.current?.focus();
      return true;
    },
  });

  React.useEffect(() => {
    if (!menu.open || !searchable) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 0);
    return () => window.clearTimeout(t);
  }, [menu.open, searchable]);

  const selectedValues = normalizeSelectValue(value, multiple);
  const selectedSet = new Set(selectedValues);
  const selectedOptions = options.filter((o) => selectedSet.has(o.value));
  const count = selectedValues.length;
  const visible = filterSelectOptions(options, query, searchable);

  const resolvedLayout = triggerLayout ?? (fullWidth ? "full" : "icon");
  const resolvedAlign = align ?? (fullWidth ? "stretch" : "left");
  const shouldCloseOnSelect = closeOnSelect ?? !multiple;

  const openAria = labels?.openAria ?? SELECT_DEFAULT_OPEN_ARIA;
  const selectedCountTpl =
    labels?.selectedCount ?? SELECT_DEFAULT_SELECTED_COUNT;
  const searchPlaceholder =
    labels?.searchPlaceholder ?? SELECT_DEFAULT_SEARCH_PLACEHOLDER;
  const searchEmpty = labels?.searchEmpty ?? SELECT_DEFAULT_SEARCH_EMPTY;
  const empty = labels?.empty ?? SELECT_DEFAULT_EMPTY;

  const pick = (optionValue: string) => {
    const next = toggleSelectValue(selectedValues, optionValue, multiple);
    onChange(next);
    if (shouldCloseOnSelect) menu.close();
  };

  const triggerAria = formatMessage(openAria, { label });
  const triggerText =
    resolvedLayout === "full"
      ? count > 1
        ? formatMessage(selectedCountTpl, { count })
        : count === 1 && selectedOptions[0]
          ? selectedOptions[0].label
          : "—"
      : (selectedOptions[0]?.label ?? label);

  const triggerStartNode = renderTriggerStart?.({
    selected: selectedOptions,
    open: menu.open,
  });

  return {
    ...menu,
    label,
    options,
    multiple,
    searchable,
    fullWidth,
    placement,
    resolvedAlign,
    resolvedLayout,
    triggerVariant,
    query,
    setQuery,
    inputRef,
    selectedSet,
    selectedOptions,
    count,
    visible,
    triggerAria,
    triggerText,
    triggerStartNode,
    searchPlaceholder,
    searchEmpty,
    empty,
    pick,
  };
}
