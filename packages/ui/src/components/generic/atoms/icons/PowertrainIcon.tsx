import type * as React from "react";
import type { IconProps } from "./Icon.type.js";

/** Combustion engine (piston) silhouette. */
export function PowertrainCombustionIcon({
  size = 20,
  className,
  ...props
}: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M7 9.5V7a1 1 0 011-1h2.5V4.5a1.5 1.5 0 013 0V6H16a1 1 0 011 1v2.5h1.5a1 1 0 011 1V14a3 3 0 01-3 3h-.5v1.5a1 1 0 01-1 1h-5a1 1 0 01-1-1V17H7a3 3 0 01-3-3v-2.5a1 1 0 011-1H7z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
    </svg>
  );
}

/** Electric motor / bolt mark. */
export function PowertrainElectricIcon({
  size = 20,
  className,
  ...props
}: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M13.2 3.5L6.8 13.2h4.3L10.5 20.5l6.8-10.2h-4.4L13.2 3.5z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Hybrid: leaf + bolt combo. */
export function PowertrainHybridIcon({
  size = 20,
  className,
  ...props
}: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M5.5 16.5c0-4.5 3.2-8.2 7.8-9.5 0 4.8-2.8 9-7.8 9.5z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M12.8 7.2c3.8.8 6.7 4 6.7 7.8 0 .5 0 1-.1 1.5-3.5-.8-6.2-3.6-6.6-9.3z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M13.5 11.2l-3.2 4.8h2.1L11.8 19l3.4-5.2h-2.2l.5-2.6z"
        fill="currentColor"
      />
    </svg>
  );
}

export type PowertrainIconKind = "combustion" | "electric" | "hybrid";

/** Map powertrain facet value → icon kind. */
export function powertrainIconKind(value: string): PowertrainIconKind {
  if (value === "electrico" || value.startsWith("electrico")) return "electric";
  if (value === "hibrido" || value.startsWith("hibrido")) return "hybrid";
  return "combustion";
}

/** Euro short label for combustion powertrain values (`Euro 5+`, `E4`, …). */
export function powertrainEuroBadge(value: string): string | undefined {
  if (!value.startsWith("combustion:")) return undefined;
  const n = value.slice("combustion:".length);
  if (n === "Euro 5plus") return "E5+";
  const m = /^Euro\s+(\d+)$/i.exec(n);
  return m ? `E${m[1]}` : undefined;
}

export function PowertrainIcon({
  kind,
  size = 20,
  className,
  ...props
}: IconProps & { kind: PowertrainIconKind }) {
  if (kind === "electric") {
    return <PowertrainElectricIcon size={size} className={className} {...props} />;
  }
  if (kind === "hybrid") {
    return <PowertrainHybridIcon size={size} className={className} {...props} />;
  }
  return <PowertrainCombustionIcon size={size} className={className} {...props} />;
}
