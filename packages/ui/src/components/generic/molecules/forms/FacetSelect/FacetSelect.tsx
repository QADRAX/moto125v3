"use client";

import * as React from "react";
import { useSlots } from "../../../../../types/useSlots.js";
import { Option } from "../../../atoms/forms/Option/Option.js";
import type { FacetSelectProps } from "./FacetSelect.type.js";
import { facetSelectStyles } from "./FacetSelect.styles.js";

/** Single-value facet select — Open molecule over {@link Select} + {@link Option}. */
export function FacetSelect({
  label,
  name,
  options,
  value = "",
  allLabel = "Todas",
  onChange,
  slots,
  slotProps,
}: FacetSelectProps) {
  const slot = useSlots(facetSelectStyles, {
    slots,
    slotProps,
    extras: {
      label: { children: label },
      select: {
        name,
        value,
        "aria-label": label,
        onChange: (e: React.ChangeEvent<HTMLSelectElement>) =>
          onChange?.(e.target.value),
      },
    },
  });

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.label.Component {...slot.label.props} />
      <slot.select.Component {...slot.select.props}>
        <Option value="">{allLabel}</Option>
        {options.map((o) => (
          <Option key={o.value} value={o.value} disabled={o.count === 0}>
            {o.label} ({o.count})
          </Option>
        ))}
      </slot.select.Component>
    </slot.root.Component>
  );
}
