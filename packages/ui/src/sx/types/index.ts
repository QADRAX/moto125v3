import type { LayoutSx } from "./layout.js";
import type { SpaceSx } from "./space.js";
import type { ColorSx } from "./color.js";
import type { TypographySx } from "./typography.js";
import type { GridSx } from "./grid.js";
import type { EffectsSx } from "./effects.js";

/**
 * Semantic style tokens (MUI-like `sx`).
 * Named by form/scale — never by feature/domain role.
 */
export type Sx = LayoutSx &
  SpaceSx &
  ColorSx &
  TypographySx &
  GridSx &
  EffectsSx;

export type { LayoutSx, SpaceSx, ColorSx, TypographySx, GridSx, EffectsSx };
export type { SpaceScale } from "./space.js";
export type { GridCols } from "./grid.js";
