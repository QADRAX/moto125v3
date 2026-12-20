/** Closed token unions for layout / box model. */
export type LayoutSx = {
  display?: "block" | "flex" | "inlineFlex" | "inlineBlock" | "grid" | "none";
  position?: "relative" | "absolute" | "fixed" | "sticky" | "static";
  inset?: 0 | "x0" | "y0";
  top?: "full" | "0" | "sm" | "3";
  left?: "0" | "full" | "center" | "3";
  right?: "0" | "sm";
  bottom?: "0" | "full";
  translate?: "centerX" | "centerY" | "nFullX";
  overflow?: "auto" | "hidden" | "visible" | "xAuto" | "yAuto";
  width?:
    | "full"
    | "auto"
    | "fit"
    | "half"
    | "2xs"
    | "xs"
    | "sm"
    | "md"
    | "lg"
    | "xl"
    | "filterPanel";
  maxWidth?:
    | "full"
    | "none"
    | "prose"
    | "page"
    | "main"
    | "wide"
    | "md"
    | "lg"
    | "xl"
    | "sm"
    | "icon"
    | "auto";
  minWidth?: 0 | "sm" | "md";
  height?:
    | "full"
    | "auto"
    | "2xs"
    | "xs"
    | "sm"
    | "md"
    | "lg"
    | "xl"
    | "2xl"
    | "thumb";
  minHeight?: "screen" | "none";
  maxHeight?:
    | "full"
    | "viewport"
    | "sm"
    | "md"
    | "lg"
    | "icon"
    | "12"
    | "70pct";
  flex?: 1 | "none";
  flexDirection?: "row" | "column";
  flexWrap?: "wrap" | "nowrap";
  alignItems?: "center" | "start" | "end" | "stretch";
  justifyContent?: "center" | "between" | "start" | "end";
  shrink?: 0 | 1;
  grow?: boolean;
  flexNone?: boolean;
  absoluteFill?: boolean;
  group?: boolean;
  pointerEvents?: "none" | "auto";
  visibility?: "srOnly" | "visible" | "hidden";
  visibleFrom?: "sm" | "md" | "lg";
  visibleUntil?: "sm" | "md" | "lg";
  flexFrom?: "sm" | "md" | "lg";
  /** Fade + width-collapse from breakpoint (button / dock labels). */
  inlineFrom?: "sm" | "md";
  zIndex?: "header" | "overlay" | "modal" | "drawer";
  snap?: "start";
  maxWidthViewport?: "viewport" | "dialog";
  cursor?: "pointer" | "grab" | "grabbing" | "zoomIn" | "default";
  select?: "none" | "auto";
  objectFit?: "cover" | "contain" | "fill";
  aspectRatio?: "video" | "photo" | "square" | "wide";
  tableLayout?: "fixed" | "auto";
  borderCollapse?: "collapse" | "separate";
  borderSpacing?: "none";
  verticalAlign?: "top" | "middle" | "bottom";
  listStyle?: "none" | "disc" | "decimal";
  breakWords?: boolean;
  lineClamp?: 2 | 3;
  itemsStretch?: boolean;
  /** Every grid row as tall as the tallest. */
  equalRows?: boolean;
  /** Single-line ellipsis (`truncate` utility). */
  truncate?: boolean;
  /** Hide horizontal scrollbar while keeping overflow scroll (chip rails). */
  scrollbarNone?: boolean;
  /** Nowrap + horizontal scroll for sticky breadcrumb rails. */
  nowrap?: boolean;
};
