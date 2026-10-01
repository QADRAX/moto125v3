import type * as React from "react";
import type { SelectVariantProps } from "./Select.variants.js";

/** Native `<select>` atom — options via {@link Option} children. */
export type SelectOwnProps = {
  children: React.ReactNode;
  name?: string;
  value?: string | number | readonly string[];
  defaultValue?: string | number | readonly string[];
  disabled?: boolean;
  required?: boolean;
  multiple?: boolean;
  autoComplete?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  id?: string;
  size?: SelectVariantProps["size"];
  variant?: SelectVariantProps["variant"];
  onChange?: React.ChangeEventHandler<HTMLSelectElement>;
  onBlur?: React.FocusEventHandler<HTMLSelectElement>;
  onFocus?: React.FocusEventHandler<HTMLSelectElement>;
};

export type SelectProps = SelectOwnProps;
