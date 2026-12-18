export type GridCols = 1 | 2 | 3 | 4;

export type GridSx = {
  gridCols?: GridCols;
  gridColsSm?: GridCols;
  gridColsMd?: GridCols;
  gridColsLg?: GridCols;
  /** auto-fill minmax: sm≈140px, md≈220px, lg≈280px */
  gridAutoFill?: "sm" | "md" | "lg";
  colSpan?: 1 | 2;
  colSpanSm?: 1 | 2;
  colSpanMd?: 1 | 2;
  colSpanLg?: 1 | 2;
};
