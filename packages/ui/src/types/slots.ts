import type * as React from "react";
import { cn } from "../utils/cn.js";
import type { Sx } from "../utils/sx.js";

/** Defaults of a slot map: `typeof Box`, `typeof Heading`, … */
export type SlotMap = Record<string, React.ElementType>;

/** Props of the default slot component (typing anchor for slots + slotProps). */
export type PropsOfSlot<Default extends React.ElementType> =
  React.ComponentPropsWithRef<Default>;

/**
 * Component that accepts at least the default’s props (Box-like, Heading-like).
 * Stricter than bare `React.ElementType` (MUI X / `ElementType<P>` style).
 */
export type SlotComponentOf<Default extends React.ElementType> =
  React.ElementType<PropsOfSlot<Default>>;

export type SlotPropsOf<Slots extends SlotMap> = {
  [K in keyof Slots]?: Partial<PropsOfSlot<Slots[K]>>;
};

/** Public MUI-like shape: `slots` + `slotProps` together. */
export type CreateSlotsAndSlotProps<Slots extends SlotMap> = {
  slots?: { [K in keyof Slots]?: SlotComponentOf<Slots[K]> };
  slotProps?: SlotPropsOf<Slots>;
};

type UnknownRecord = Record<string, unknown>;

function isPlainObject(value: unknown): value is UnknownRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * Merge molecule defaults with consumer `slotProps`.
 * Consumer wins on scalar props; `className` concatenates; `sx` / `style` shallow-merge.
 */
export function mergeSlotProps<T extends UnknownRecord>(
  defaults: T,
  overrides?: Partial<T> | null,
): T {
  if (!overrides) return defaults;

  const result: UnknownRecord = { ...defaults };

  for (const key of Object.keys(overrides) as (keyof T & string)[]) {
    const overrideValue = overrides[key];
    if (overrideValue === undefined) continue;

    const defaultValue = defaults[key];

    if (key === "className") {
      result[key] = cn(
        defaultValue as string | undefined,
        overrideValue as string | undefined,
      );
      continue;
    }

    if (key === "sx" || key === "style") {
      const base = isPlainObject(defaultValue) ? defaultValue : {};
      const over = isPlainObject(overrideValue) ? overrideValue : {};
      result[key] = { ...base, ...over };
      continue;
    }

    result[key] = overrideValue;
  }

  return result as T;
}

/** Convenience: merge root host `className`/`sx` into `slotProps.root` defaults. */
export function mergeRootSlotProps<T extends { className?: string; sx?: Sx }>(
  defaults: T,
  host: { className?: string; sx?: Sx } | undefined,
  overrides?: Partial<T> | null,
): T {
  const withHost = mergeSlotProps(defaults, {
    ...(host?.className ? { className: host.className } : {}),
    ...(host?.sx ? { sx: host.sx } : {}),
  } as Partial<T>);
  return mergeSlotProps(withHost, overrides);
}
