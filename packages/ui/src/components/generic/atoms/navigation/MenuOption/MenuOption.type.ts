import type * as React from "react";

export type MenuOptionOwnProps = {
  children: React.ReactNode;
  selected?: boolean;
  disabled?: boolean;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  density?: "comfortable" | "compact" | "option";
};

export type MenuOptionProps = MenuOptionOwnProps;
