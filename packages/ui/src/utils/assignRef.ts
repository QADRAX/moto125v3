import type * as React from "react";

/** Write `value` into a callback or object ref (no-op when `ref` is unset). */
export function assignRef<T>(ref: React.Ref<T> | undefined, value: T | null) {
  if (!ref) return;
  if (typeof ref === "function") {
    ref(value);
    return;
  }
  (ref as React.MutableRefObject<T | null>).current = value;
}
