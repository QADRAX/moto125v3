"use client";

import { cn } from "../../../../../utils/cn.js";
import {
  PowertrainIcon,
  powertrainEuroBadge,
  powertrainIconKind,
} from "../../../atoms/icons/PowertrainIcon.js";

export type FacetIconProps = {
  /** Remote PNG/JPG from Strapi (brand / type / class). */
  iconUrl?: string;
  /** Powertrain value (`electrico`, `combustion:Euro 5`, …) for SVG. */
  powertrainValue?: string;
  /** Fallback initials when no image. */
  label?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
};

const SIZE_PX = { sm: 16, md: 20, lg: 28 } as const;
const BOX = {
  sm: "h-5 w-5",
  md: "h-6 w-6",
  lg: "h-8 w-8",
} as const;

/**
 * Unified facet thumbnail: Strapi PNG in a padded tile, or powertrain SVG.
 */
export function FacetIcon({
  iconUrl,
  powertrainValue,
  label,
  size = "md",
  className,
}: FacetIconProps) {
  const px = SIZE_PX[size];
  const box = BOX[size];

  if (iconUrl) {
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
    const badge = powertrainEuroBadge(powertrainValue);
    const tone =
      kind === "electric"
        ? "text-sky-700 bg-sky-50 border-sky-200"
        : kind === "hybrid"
          ? "text-emerald-700 bg-emerald-50 border-emerald-200"
          : "text-amber-800 bg-amber-50 border-amber-200";

    return (
      <span
        className={cn(
          "relative inline-flex shrink-0 items-center justify-center rounded-md border",
          box,
          tone,
          className,
        )}
      >
        <PowertrainIcon kind={kind} size={Math.round(px * 0.72)} />
        {badge ? (
          <span className="absolute -bottom-0.5 -right-0.5 rounded bg-[var(--color-heading)] px-0.5 text-[8px] font-bold leading-none text-white">
            {badge}
          </span>
        ) : null}
      </span>
    );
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
