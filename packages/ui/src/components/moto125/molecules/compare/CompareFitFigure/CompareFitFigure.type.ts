import type { UiMessages } from "../../../../../messages/types.js";
import type { CompareMoto } from "../../../../../utils/compare/types.js";

export type CompareFitFigureOwnProps = {
  moto: CompareMoto;
  /** Rider height in cm. */
  riderHeight: number;
  /** Shared by every figure, so motos keep their relative size. */
  drawingWidth: number;
  labels: UiMessages["compare"]["fit"];
};

export type CompareFitFigureProps = CompareFitFigureOwnProps;
