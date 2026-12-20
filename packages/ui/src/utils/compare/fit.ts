import type { CompareMoto } from "./types.js";

export type CompareFitLevel = "flat" | "just" | "tiptoe" | "notReached";

export type CompareFit = {
  level: CompareFitLevel;
  /** Whole centimetres from the heel to the ground, when they matter. */
  missingCm?: number;
  seatHeight: number;
  /** All in mm, for a drawing at scale. Missing without a measured drawing. */
  figure?: {
    rider: { height: number; leg: number; x: number };
    moto: { x: number; width: number; height: number };
  };
};

/** Leg minus seat height, in mm, from which each level starts. */
const LEVEL_MARGIN = { flat: 20, just: -40, tiptoe: -90 };

function levelFor(margin: number): CompareFitLevel {
  if (margin >= LEVEL_MARGIN.flat) return "flat";
  if (margin >= LEVEL_MARGIN.just) return "just";
  return margin >= LEVEL_MARGIN.tiptoe ? "tiptoe" : "notReached";
}

/** Space around the moto for the rider and the seat mark. */
const SIDE_ROOM_MM = 420;

/** Real length, or the one its drawing has once the seat is at its height. */
function motoLength({ specs, type }: CompareMoto): number | undefined {
  if (specs.length) return specs.length;
  if (!specs.seatHeight || !type?.drawing) return undefined;
  const [, , width, height] = type.drawing.crop;
  return Math.round(((specs.seatHeight / type.drawing.seat) * width) / height);
}

/**
 * Same drawing width for every moto, so they keep their relative size. 0 when
 * there is nothing to draw.
 */
export function fitDrawingWidth(motos: readonly CompareMoto[]): number {
  const lengths = motos
    .filter((moto) => moto.specs.seatHeight && moto.type?.drawing)
    .map((moto) => motoLength(moto) ?? 0);
  return lengths.length ? Math.max(...lengths) + SIDE_ROOM_MM : 0;
}

/** Can this rider reach the ground? `null` without seat height. */
export function compareFit(
  moto: CompareMoto,
  riderCm: number,
  drawingWidth: number,
): CompareFit | null {
  const seatHeight = moto.specs.seatHeight;
  if (!seatHeight) return null;
  // Inseam is about 47 % of the height, plus footwear.
  const leg = riderCm * 4.7 + 30;
  const margin = leg - seatHeight;
  const level = levelFor(margin);
  const missingCm =
    margin < LEVEL_MARGIN.just ? Math.round(-margin / 10) : undefined;
  const drawing = moto.type?.drawing;
  const width = motoLength(moto);
  if (!drawing || !width) return { level, missingCm, seatHeight };

  const natural = (width * drawing.crop[3]) / drawing.crop[2];
  // Stretch the drawing so its seat sits at the real height, within reason.
  const stretch = Math.min(
    1.18,
    Math.max(0.85, seatHeight / drawing.seat / natural),
  );
  const x = (drawingWidth - width) / 2 + 50;
  return {
    level,
    missingCm,
    seatHeight,
    figure: {
      rider: { height: riderCm * 10, leg, x: x + width * 0.37 },
      moto: { x, width, height: natural * stretch },
    },
  };
}
