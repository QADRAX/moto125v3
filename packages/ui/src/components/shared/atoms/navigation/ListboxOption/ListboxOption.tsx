import type * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { Kbd } from "../../typography/Kbd/Kbd.js";
import type { ListboxOptionProps } from "./ListboxOption.type.js";

/**
 * Link row inside a `role="listbox"`. Focus stays in the combobox input, so
 * the row is out of the tab order; the active one also shows the Enter key.
 */
export function ListboxOption({
  component,
  active = false,
  children,
  ...rest
}: ListboxOptionProps) {
  const Component = (component ?? "a") as React.ElementType;

  return (
    <Component
      role="option"
      aria-selected={active}
      tabIndex={-1}
      className={cn(
        "flex min-h-11 scroll-my-2 items-center gap-3 rounded-md px-2 py-2 text-inherit no-underline outline-none",
        active &&
          "bg-[var(--color-surface-2)] forced-colors:outline forced-colors:outline-2",
      )}
      {...rest}
    >
      {children}
      <span
        aria-hidden="true"
        className={cn("ml-auto hidden sm:flex", !active && "sm:invisible")}
      >
        <Kbd>↵</Kbd>
      </span>
    </Component>
  );
}
