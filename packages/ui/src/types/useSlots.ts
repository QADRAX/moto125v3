import type * as React from "react";
import type { Sx } from "../utils/sx.js";
import {
  mergeRootSlotProps,
  mergeSlotProps,
  type PropsOfSlot,
  type SlotComponentOf,
  type SlotMap,
  type SlotPropsOf,
} from "./slots.js";

/** Default slot components + default slot props (`Component.styles.ts`). */
export type SlotStyleConfig<Slots extends SlotMap> = {
  slots: Slots;
  slotProps?: SlotPropsOf<Slots>;
};

export type ResolvedSlot<Default extends React.ElementType> = {
  Component: SlotComponentOf<Default>;
  props: PropsOfSlot<Default>;
};

export type ResolvedSlots<Slots extends SlotMap> = {
  [K in keyof Slots]: ResolvedSlot<Slots[K]>;
};

export type UseSlotsOptions<Slots extends SlotMap> = {
  slots?: { [K in keyof Slots]?: SlotComponentOf<Slots[K]> };
  slotProps?: SlotPropsOf<Slots>;
  /** Merged into the `root` slot (host convenience). */
  className?: string;
  /** Merged into the `root` slot (host convenience). */
  sx?: Sx;
  /**
   * Extra defaults merged after styles, before consumer `slotProps`
   * (e.g. aria-labels from `useUiMessages`).
   */
  extras?: SlotPropsOf<Slots>;
};

/**
 * Resolve all slot Components + merged props in one call.
 *
 * @example
 * ```tsx
 * const slot = useSlots(homeFeaturedGridStyles, { slots, slotProps, className });
 * return <slot.root.Component {...slot.root.props}>…</slot.root.Component>;
 * ```
 */
export function resolveSlots<Slots extends SlotMap>(
  styles: SlotStyleConfig<Slots>,
  options: UseSlotsOptions<Slots> = {},
): ResolvedSlots<Slots> {
  const result = {} as ResolvedSlots<Slots>;
  const keys = Object.keys(styles.slots) as Array<keyof Slots & string>;

  for (const key of keys) {
    const DefaultComp = styles.slots[key];
    const Component = (options.slots?.[key] ?? DefaultComp) as SlotComponentOf<
      Slots[typeof key]
    >;

    const styleDefaults = (styles.slotProps?.[key] ?? {}) as Partial<
      PropsOfSlot<Slots[typeof key]>
    >;
    const extraDefaults = (options.extras?.[key] ?? {}) as Partial<
      PropsOfSlot<Slots[typeof key]>
    >;
    const consumer = (options.slotProps?.[key] ?? {}) as Partial<
      PropsOfSlot<Slots[typeof key]>
    >;

    const base = mergeSlotProps(
      styleDefaults as Record<string, unknown>,
      extraDefaults as Record<string, unknown>,
    );

    let props: PropsOfSlot<Slots[typeof key]>;
    if (key === "root") {
      props = mergeRootSlotProps(
        base as PropsOfSlot<Slots[typeof key]> & {
          className?: string;
          sx?: Sx;
        },
        { className: options.className, sx: options.sx },
        consumer as Partial<
          PropsOfSlot<Slots[typeof key]> & { className?: string; sx?: Sx }
        >,
      ) as PropsOfSlot<Slots[typeof key]>;
    } else {
      props = mergeSlotProps(
        base,
        consumer as Record<string, unknown>,
      ) as PropsOfSlot<Slots[typeof key]>;
    }

    result[key] = { Component, props } as ResolvedSlots<Slots>[typeof key];
  }

  return result;
}

/**
 * Hook alias of {@link resolveSlots} (pure; no React state — stable DX name).
 */
export function useSlots<Slots extends SlotMap>(
  styles: SlotStyleConfig<Slots>,
  options: UseSlotsOptions<Slots> = {},
): ResolvedSlots<Slots> {
  return resolveSlots(styles, options);
}
