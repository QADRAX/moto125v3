"use client";

import * as React from "react";
import { useMenuNesting } from "../../../../../hooks/useMenuNesting.js";
import type { MenuNestingBridgeProps } from "./MenuNestingBridge.type.js";

/** Exposes the nearest nested-menu closer to a parent Menu via a ref (renders nothing). */
export function MenuNestingBridge({
  closeNestedThenRef,
}: MenuNestingBridgeProps) {
  const nesting = useMenuNesting();
  React.useEffect(() => {
    if (!nesting) return;
    closeNestedThenRef.current = nesting.closeNestedThen;
    return () => {
      closeNestedThenRef.current = (then) => then();
    };
  }, [nesting, closeNestedThenRef]);
  return null;
}
