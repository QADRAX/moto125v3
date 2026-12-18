import type { IconProps } from "./Icon.type.js";
import { PowertrainCombustionIcon } from "./PowertrainCombustionIcon.js";
import { PowertrainElectricIcon } from "./PowertrainElectricIcon.js";
import { PowertrainHybridIcon } from "./PowertrainHybridIcon.js";
import type { PowertrainIconKind } from "./powertrainIcon.utils.js";

/** Powertrain glyph by kind (combustion / electric / hybrid). */
export function PowertrainIcon({
  kind,
  size = 20,
  ...props
}: IconProps & { kind: PowertrainIconKind }) {
  if (kind === "electric") {
    return <PowertrainElectricIcon size={size} {...props} />;
  }
  if (kind === "hybrid") {
    return <PowertrainHybridIcon size={size} {...props} />;
  }
  return <PowertrainCombustionIcon size={size} {...props} />;
}
