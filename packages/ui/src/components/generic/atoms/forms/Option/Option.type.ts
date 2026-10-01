import type * as React from "react";

/** Native `<option>` atom for {@link Select}. */
export type OptionOwnProps = {
  children: React.ReactNode;
  value?: string | number;
  disabled?: boolean;
  label?: string;
  selected?: boolean;
};

export type OptionProps = OptionOwnProps;
