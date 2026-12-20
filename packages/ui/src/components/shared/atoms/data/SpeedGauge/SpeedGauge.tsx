import { cn } from "../../../../../utils/cn.js";
import { DIAL, START_ANGLE, SWEEP } from "./SpeedGauge.constants.js";
import type { SpeedGaugeProps } from "./SpeedGauge.type.js";

/** Small speedometer: dial, needle and figure. */
export function SpeedGauge({
  value,
  max,
  unit,
  highlight = false,
  ...rest
}: SpeedGaugeProps) {
  const share = Math.min(1, Math.max(0, value / max));
  return (
    <svg
      viewBox="0 0 64 60"
      role="img"
      className={cn(
        "h-[52px] w-14 shrink-0 md:h-[60px] md:w-16",
        highlight
          ? "text-[var(--color-primary)]"
          : "text-[var(--color-heading)]",
      )}
      {...rest}
    >
      <g fill="none" strokeWidth="5" strokeLinecap="round">
        <path d={DIAL} className="stroke-[var(--color-border)]" />
        {share > 0 ? (
          <path
            d={DIAL}
            pathLength={100}
            strokeDasharray={`${share * 100} 200`}
            stroke="currentColor"
          />
        ) : null}
        <path
          d="M32 11 V16"
          strokeWidth="3"
          stroke="currentColor"
          transform={`rotate(${START_ANGLE + SWEEP * share} 32 32)`}
        />
      </g>
      <text
        x="32"
        y="38"
        textAnchor="middle"
        className="fill-[var(--color-heading)] font-heading text-[17px] font-bold tabular-nums"
      >
        {Math.round(value)}
      </text>
      <text
        x="32"
        y="50"
        textAnchor="middle"
        className="fill-[var(--color-muted)] font-body text-[10px]"
      >
        {unit}
      </text>
    </svg>
  );
}
