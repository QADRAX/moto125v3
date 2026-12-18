import type * as React from "react";

export type MenuOptionLabelOwnProps = {
  children: React.ReactNode;
  /**
   * `inherit` follows the option row color (selected state);
   * `heading` keeps the label in heading color.
   */
  tone?: "inherit" | "heading";
};

export type MenuOptionLabelProps = MenuOptionLabelOwnProps;
