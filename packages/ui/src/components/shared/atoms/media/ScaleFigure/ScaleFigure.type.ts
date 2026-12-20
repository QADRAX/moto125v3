/** Props for a person standing behind an object, both at the same scale. */
export type ScaleFigureOwnProps = {
  /** Drawing size in world units (e.g. mm). */
  width: number;
  height: number;
  /**
   * Person: total height, inseam and horizontal centre. Without person or
   * object it only keeps the room, so a row of figures shares its ground.
   */
  person?: { height: number; leg: number; x: number };
  /** Object drawing, stretched to its real size. */
  object?: {
    src: string;
    crop: readonly [number, number, number, number];
    /** Width and height of the source image. */
    sourceSize: readonly [number, number];
    x: number;
    width: number;
    height: number;
  };
  /** Height of the dimension mark beside the object. */
  mark?: number;
  label?: string;
};

export type ScaleFigureProps = ScaleFigureOwnProps;
