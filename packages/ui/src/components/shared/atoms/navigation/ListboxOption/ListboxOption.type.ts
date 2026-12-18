import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";

/** Props for a link rendered as a `role="option"` row of a combobox list. */
export type ListboxOptionOwnProps = {
  /** Highlighted by the keyboard or the pointer (`aria-activedescendant`). */
  active?: boolean;
  href: string;
  children: React.ReactNode;
};

export type ListboxOptionProps<C extends React.ElementType = "a"> =
  PolymorphicProps<C, ListboxOptionOwnProps>;
