import * as React from "react";
import type { OptionProps } from "./Option.type.js";

/** Native option row for {@link Select}. */
export function Option({ children, ...rest }: OptionProps) {
  return <option {...rest}>{children}</option>;
}
