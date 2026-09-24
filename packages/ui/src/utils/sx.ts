import { cn } from "./cn.js";

/**
 * Semantic layout tokens for atoms (MUI-like).
 * Tailwind mapping lives here — molecules/organisms must not pass utility strings.
 */
export type Sx = {
  display?: "block" | "flex" | "inlineFlex" | "inlineBlock" | "grid" | "none";
  position?: "relative" | "absolute" | "fixed" | "sticky" | "static";
  inset?: 0;
  overflow?: "auto" | "hidden" | "visible" | "xAuto" | "yAuto";
  width?: "full" | "auto" | "fit";
  maxWidth?: "full" | "prose" | "page" | "none";
  height?: "full" | "auto";
  minHeight?: "screen";
  flex?: 1 | "none";
  flexDirection?: "row" | "column";
  flexWrap?: "wrap" | "nowrap";
  alignItems?: "center" | "start" | "end" | "stretch";
  justifyContent?: "center" | "between" | "start" | "end";
  gap?: "none" | "xs" | "sm" | "md" | "lg";
  p?: "none" | "xs" | "sm" | "md" | "lg";
  px?: "none" | "xs" | "sm" | "md" | "lg";
  py?: "none" | "xs" | "sm" | "md" | "lg";
  pl?: "none" | "xs" | "sm" | "md" | "lg";
  borderLeft?: "primary";
  color?: "text" | "heading" | "muted" | "white" | "inherit" | "code";
  bgCode?: boolean;
  headerHeight?: boolean;
  iconHit?: boolean;
  m?: "none" | "xs" | "sm" | "md" | "lg";
  mx?: "none" | "auto" | "xs" | "sm" | "md" | "lg";
  my?: "none" | "xs" | "sm" | "md" | "lg";
  mt?: "none" | "xs" | "sm" | "md" | "lg" | "xl";
  mb?: "none" | "xs" | "sm" | "md" | "lg" | "xl";
  textAlign?: "left" | "center" | "right";
  cursor?: "pointer" | "grab" | "grabbing" | "zoomIn" | "default";
  zIndex?: "header" | "overlay" | "modal";
  bg?: "bg" | "surface" | "surface2" | "white" | "transparent" | "overlay";
  border?: "none" | "default" | "primaryThick";
  rounded?: "none" | "sm" | "md" | "full";
  shadow?: "none" | "sm" | "md";
  tableLayout?: "fixed" | "auto";
  borderCollapse?: "collapse" | "separate";
  verticalAlign?: "top" | "middle" | "bottom";
  objectFit?: "cover" | "contain" | "fill";
  aspectRatio?: "video" | "photo" | "square";
  select?: "none" | "auto";
  visibility?: "srOnly";
  /** Show from breakpoint up (`hidden` below). */
  visibleFrom?: "sm" | "md" | "lg";
  /** Hide from breakpoint up (`md:hidden`). */
  visibleUntil?: "sm" | "md" | "lg";
  /** Flex from breakpoint up. */
  flexFrom?: "sm" | "md" | "lg";
  listStyle?: "none" | "disc" | "decimal";
  font?: "heading" | "body";
  fontWeight?: "normal" | "medium" | "semibold" | "bold";
  textTransform?: "none" | "uppercase" | "normalCase";
  leading?: "none" | "tight" | "relaxed";
  italic?: boolean;
  underline?: boolean;
  opacity?: "muted" | "soft" | "full";
  maxHeight?: "viewport95";
  maxWidthViewport?: "viewport95" | "dialog";
  pageGutter?: boolean;
  snap?: "start";
  flexNone?: boolean;
  pointerEvents?: "none" | "auto";
  shrink?: 0 | 1;
  minWidth?: 0;
};

const displayMap = {
  block: "block",
  flex: "flex",
  inlineFlex: "inline-flex",
  inlineBlock: "inline-block",
  grid: "grid",
  none: "hidden",
} as const;

const positionMap = {
  relative: "relative",
  absolute: "absolute",
  fixed: "fixed",
  sticky: "sticky",
  static: "static",
} as const;

const overflowMap = {
  auto: "overflow-auto",
  hidden: "overflow-hidden",
  visible: "overflow-visible",
  xAuto: "overflow-x-auto",
  yAuto: "overflow-y-auto",
} as const;

const spaceMap = {
  none: "0",
  xs: "1",
  sm: "2",
  md: "4",
  lg: "6",
  xl: "8",
} as const;

const gapMap = {
  none: "gap-0",
  xs: "gap-1",
  sm: "gap-2",
  md: "gap-4",
  lg: "gap-6",
} as const;

const bgMap = {
  bg: "bg-[var(--color-bg)]",
  surface: "bg-[var(--color-surface)]",
  surface2: "bg-[var(--color-surface-2)]",
  white: "bg-white",
  transparent: "bg-transparent",
  overlay: "bg-black/90",
} as const;

const zMap = {
  header: "z-50",
  overlay: "z-[1000]",
  modal: "z-[1001]",
} as const;

/** Maps semantic `sx` tokens → Tailwind classes (atom implementation only). */
export function sxToClassName(sx?: Sx | null): string | undefined {
  if (!sx) return undefined;

  return cn(
    sx.display && displayMap[sx.display],
    sx.position && positionMap[sx.position],
    sx.inset === 0 && "inset-0",
    sx.overflow && overflowMap[sx.overflow],
    sx.width === "full" && "w-full",
    sx.width === "auto" && "w-auto",
    sx.width === "fit" && "w-fit",
    sx.maxWidth === "full" && "max-w-full",
    sx.maxWidth === "prose" && "max-w-none",
    sx.maxWidth === "page" && "max-w-page",
    sx.maxWidth === "none" && "max-w-none",
    sx.height === "full" && "h-full",
    sx.height === "auto" && "h-auto",
    sx.minHeight === "screen" && "min-h-screen",
    sx.flex === 1 && "flex-1",
    sx.flex === "none" && "flex-none",
    sx.flexDirection === "row" && "flex-row",
    sx.flexDirection === "column" && "flex-col",
    sx.flexWrap === "wrap" && "flex-wrap",
    sx.flexWrap === "nowrap" && "flex-nowrap",
    sx.alignItems === "center" && "items-center",
    sx.alignItems === "start" && "items-start",
    sx.alignItems === "end" && "items-end",
    sx.alignItems === "stretch" && "items-stretch",
    sx.justifyContent === "center" && "justify-center",
    sx.justifyContent === "between" && "justify-between",
    sx.justifyContent === "start" && "justify-start",
    sx.justifyContent === "end" && "justify-end",
    sx.gap && gapMap[sx.gap],
    sx.p && `p-${spaceMap[sx.p]}`,
    sx.px && `px-${spaceMap[sx.px]}`,
    sx.py && `py-${spaceMap[sx.py]}`,
    sx.pl && `pl-${spaceMap[sx.pl]}`,
    sx.borderLeft === "primary" && "border-l-4 border-[var(--color-primary)]",
    sx.color === "text" && "text-[var(--color-text)]",
    sx.color === "heading" && "text-[var(--color-heading)]",
    sx.color === "muted" && "text-[var(--color-muted)]",
    sx.color === "white" && "text-white",
    sx.color === "inherit" && "text-inherit",
    sx.color === "code" && "text-neutral-100",
    sx.bgCode && "bg-neutral-950",
    sx.headerHeight && "h-12",
    sx.iconHit && "h-10 w-10",
    sx.m && `m-${spaceMap[sx.m]}`,
    sx.mx === "auto" && "mx-auto",
    sx.mx && sx.mx !== "auto" && `mx-${spaceMap[sx.mx]}`,
    sx.my && `my-${spaceMap[sx.my]}`,
    sx.mt && `mt-${spaceMap[sx.mt]}`,
    sx.mb && `mb-${spaceMap[sx.mb]}`,
    sx.textAlign === "left" && "text-left",
    sx.textAlign === "center" && "text-center",
    sx.textAlign === "right" && "text-right",
    sx.cursor === "pointer" && "cursor-pointer",
    sx.cursor === "grab" && "cursor-grab",
    sx.cursor === "grabbing" && "cursor-grabbing",
    sx.cursor === "zoomIn" && "cursor-zoom-in",
    sx.cursor === "default" && "cursor-default",
    sx.zIndex && zMap[sx.zIndex],
    sx.bg && bgMap[sx.bg],
    sx.border === "default" && "border border-[var(--color-border)]",
    sx.border === "primaryThick" && "border-b-[3px] border-[var(--color-primary)]",
    sx.border === "none" && "border-0",
    sx.rounded === "sm" && "rounded-sm",
    sx.rounded === "md" && "rounded-md",
    sx.rounded === "full" && "rounded-full",
    sx.rounded === "none" && "rounded-none",
    sx.shadow === "sm" && "shadow-[var(--shadow-sm)]",
    sx.shadow === "md" && "shadow-[var(--shadow-md)]",
    sx.tableLayout === "fixed" && "table-fixed",
    sx.tableLayout === "auto" && "table-auto",
    sx.borderCollapse === "collapse" && "border-collapse",
    sx.borderCollapse === "separate" && "border-separate",
    sx.verticalAlign === "top" && "align-top",
    sx.verticalAlign === "middle" && "align-middle",
    sx.verticalAlign === "bottom" && "align-bottom",
    sx.objectFit === "cover" && "object-cover",
    sx.objectFit === "contain" && "object-contain",
    sx.objectFit === "fill" && "object-fill",
    sx.aspectRatio === "video" && "aspect-video",
    sx.aspectRatio === "photo" && "aspect-[3/2]",
    sx.aspectRatio === "square" && "aspect-square",
    sx.select === "none" && "select-none",
    sx.visibility === "srOnly" && "sr-only",
    sx.visibleFrom === "sm" && "hidden sm:block",
    sx.visibleFrom === "md" && "hidden md:block",
    sx.visibleFrom === "lg" && "hidden lg:block",
    sx.visibleUntil === "sm" && "sm:hidden",
    sx.visibleUntil === "md" && "md:hidden",
    sx.visibleUntil === "lg" && "lg:hidden",
    sx.flexFrom === "sm" && "hidden sm:flex",
    sx.flexFrom === "md" && "hidden md:flex",
    sx.flexFrom === "lg" && "hidden lg:flex",
    sx.listStyle === "none" && "list-none",
    sx.listStyle === "disc" && "list-disc",
    sx.listStyle === "decimal" && "list-decimal",
    sx.font === "heading" && "font-heading",
    sx.font === "body" && "font-body",
    sx.fontWeight === "normal" && "font-normal",
    sx.fontWeight === "medium" && "font-medium",
    sx.fontWeight === "semibold" && "font-semibold",
    sx.fontWeight === "bold" && "font-bold",
    sx.textTransform === "uppercase" && "uppercase",
    sx.textTransform === "normalCase" && "normal-case",
    sx.textTransform === "none" && "normal-case",
    sx.leading === "none" && "leading-none",
    sx.leading === "tight" && "leading-tight",
    sx.leading === "relaxed" && "leading-relaxed",
    sx.italic && "italic",
    sx.underline && "underline",
    sx.opacity === "muted" && "opacity-80",
    sx.opacity === "soft" && "opacity-90",
    sx.opacity === "full" && "opacity-100",
    sx.maxHeight === "viewport95" && "max-h-[95vh]",
    sx.maxWidthViewport === "viewport95" && "max-w-[95vw]",
    sx.maxWidthViewport === "dialog" && "w-[min(680px,92vw)]",
    sx.pageGutter && "mx-auto max-w-page px-4 sm:px-6",
    sx.snap === "start" && "snap-start",
    sx.flexNone && "flex-none",
    sx.pointerEvents === "none" && "pointer-events-none",
    sx.pointerEvents === "auto" && "pointer-events-auto",
    sx.shrink === 0 && "shrink-0",
    sx.shrink === 1 && "shrink",
    sx.minWidth === 0 && "min-w-0",
  );
}
