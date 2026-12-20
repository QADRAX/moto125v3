import type { SliderProps } from "./Slider.type.js";

/** Native range input with the brand accent and a 44px touch area. */
export function Slider({
  value,
  onValueChange,
  valueText,
  ...rest
}: SliderProps) {
  return (
    <input
      type="range"
      value={value}
      aria-valuetext={valueText}
      onChange={(event) => onValueChange(Number(event.target.value))}
      className="h-11 w-full max-w-[380px] min-w-0 flex-[1_1_180px] cursor-pointer rounded-sm accent-[var(--color-primary)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)]"
      {...rest}
    />
  );
}
