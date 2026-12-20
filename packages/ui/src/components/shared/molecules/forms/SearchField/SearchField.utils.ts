import type * as React from "react";

/** Results are live: "search" on the phone keyboard only has to put it away. */
export function hideKeyboard(event: React.KeyboardEvent<HTMLInputElement>) {
  if (event.key === "Enter") event.currentTarget.blur();
}
