import type * as React from "react";

export type MenuNestingBridgeOwnProps = {
  /** Receives the nesting closer; reset to a passthrough on unmount. */
  closeNestedThenRef: React.MutableRefObject<(then: () => void) => void>;
};

export type MenuNestingBridgeProps = MenuNestingBridgeOwnProps;
