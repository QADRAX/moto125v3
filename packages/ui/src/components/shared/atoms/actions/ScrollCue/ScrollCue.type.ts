import type * as React from "react";

/** Props for {@link ScrollCue}. */
export type ScrollCueOwnProps = {
  /** Short visible label. */
  children: React.ReactNode;
};

export type ScrollCueProps = ScrollCueOwnProps &
  Omit<
    React.ComponentPropsWithoutRef<"button">,
    "className" | "children" | "type"
  >;
