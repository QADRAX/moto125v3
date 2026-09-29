"use client";

import { cn } from "../../../../../utils/cn.js";
import {
  PowertrainIcon,
  powertrainIconKind,
} from "../../../atoms/icons/PowertrainIcon.js";

export type FacetIconVariant = "tile" | "plain";

export type FacetIconProps = {
  /** Remote PNG/JPG from Strapi (brand / type / class). */
  iconUrl?: string;
  /** Powertrain value (`electrico`, `combustion`, `hibrido`) for SVG. */
  powertrainValue?: string;
  /** Fallback initials when no image. */
  label?: string;
  size?: "sm" | "md" | "lg";
  /**
   * `tile` — bordered padded box (legacy).
   * `plain` — transparent PNG, no box (marcas / clases / tipos).
   */
  variant?: FacetIconVariant;
  className?: string;
};

const SIZE_PX = { sm: 16, md: 20, lg: 28 } as const;
const BOX = {
  sm: "h-5 w-5",
  md: "h-6 w-6",
  lg: "h-8 w-8",
} as const;

/**
 * Unified facet thumbnail: plain Strapi PNG, or powertrain SVG.
 */
export function FacetIcon({
  iconUrl,
  powertrainValue,
  label,
  size = "md",
  variant = "tile",
  className,
}: FacetIconProps) {
  const px = SIZE_PX[size];
  const box = BOX[size];

  if (iconUrl) {
    if (variant === "plain") {
      return (
        <span
          className={cn(
            "inline-flex shrink-0 items-center justify-center overflow-visible bg-transparent",
            box,
            className,
          )}
        >
          <img
            src={iconUrl}
            alt=""
            width={px}
            height={px}
            className="h-full w-full object-contain"
            loading="lazy"
            decoding="async"
          />
        </span>
      );
    }
    return (
      <span
        className={cn(
          "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-md border border-[var(--color-border)] bg-white p-0.5",
          box,
          className,
        )}
      >
        <img
          src={iconUrl}
          alt=""
          width={px}
          height={px}
          className="h-full w-full object-contain"
          loading="lazy"
          decoding="async"
        />
      </span>
    );
  }

  if (powertrainValue) {
    const kind = powertrainIconKind(powertrainValue);
    const tone =
      kind === "electric"
        ? "text-sky-700"
        : kind === "hybrid"
          ? "text-emerald-700"
          : "text-amber-800";

    return (
      <span
        className={cn(
          "relative inline-flex shrink-0 items-center justify-center bg-transparent",
          box,
          tone,
          className,
        )}
      >
        <PowertrainIcon kind={kind} size={Math.round(px * 0.9)} />
      </span>
    );
  }

  if (variant === "plain") {
    return null;
  }

  const initials = (label ?? "?").trim().slice(0, 2).toUpperCase() || "?";
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-md border border-[var(--color-border)] bg-[var(--color-surface-2)] text-[9px] font-semibold uppercase text-[var(--color-muted)]",
        box,
        className,
      )}
    >
      {initials}
    </span>
  );
}
