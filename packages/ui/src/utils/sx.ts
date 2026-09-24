import { cn } from "./cn.js";

/**
 * Semantic style tokens (MUI-like `sx`).
 * Tailwind mapping lives here only — consumers never pass utility strings.
 */
export type Sx = {
  display?: "block" | "flex" | "inlineFlex" | "inlineBlock" | "grid" | "none";
  position?: "relative" | "absolute" | "fixed" | "sticky" | "static";
  inset?: 0 | "x0" | "y0";
  top?: "full" | "0" | "sm";
  left?: "0" | "full" | "center";
  right?: "0" | "sm";
  bottom?: "0";
  translate?: "centerX" | "centerY" | "nFullX";
  overflow?: "auto" | "hidden" | "visible" | "xAuto" | "yAuto";
  width?: "full" | "auto" | "fit" | "half" | "drawer" | "carouselSlide" | "rowThumb" | "iconCircle";
  maxWidth?: "full" | "prose" | "page" | "pageWide" | "none" | "md" | "card" | "brand" | "specs";
  minWidth?: 0 | "menu";
  height?: "full" | "auto" | "header" | "logo" | "logoLg" | "logoSm" | "placeholder" | "thumb" | "rowThumb" | "gallery";
  minHeight?: "screen" | "carousel";
  maxHeight?: "viewport95" | "menu" | "thumbPct";
  flex?: 1 | "none";
  flexDirection?: "row" | "column";
  flexWrap?: "wrap" | "nowrap";
  alignItems?: "center" | "start" | "end" | "stretch";
  justifyContent?: "center" | "between" | "start" | "end";
  gap?: "none" | "xs" | "sm" | "md" | "lg";
  spaceY?: "xs" | "sm" | "md" | "lg" | "xl" | "section";
  colSpan?: "lg2";
  itemsStretch?: boolean;
  breakWords?: boolean;
  lineClamp?: 2 | 3;
  p?: "none" | "xs" | "sm" | "md" | "lg";
  px?: "none" | "xs" | "sm" | "md" | "lg";
  py?: "none" | "xs" | "sm" | "md" | "lg";
  pt?: "none" | "xs" | "sm" | "md" | "lg";
  pb?: "none" | "xs" | "sm" | "md" | "lg";
  pl?: "none" | "xs" | "sm" | "md" | "lg";
  pr?: "none" | "xs" | "sm" | "md" | "lg";
  m?: "none" | "xs" | "sm" | "md" | "lg";
  mx?: "none" | "auto" | "xs" | "sm" | "md" | "lg" | "bleed";
  my?: "none" | "xs" | "sm" | "md" | "lg";
  mt?: "none" | "xs" | "sm" | "md" | "lg" | "xl" | "section";
  mb?: "none" | "xs" | "sm" | "md" | "lg" | "xl";
  ml?: "none" | "xs" | "sm" | "md" | "lg";
  mr?: "none" | "xs" | "sm" | "md" | "lg";
  textAlign?: "left" | "center" | "right";
  cursor?: "pointer" | "grab" | "grabbing" | "zoomIn" | "default";
  zIndex?: "header" | "overlay" | "modal" | "drawer";
  bg?:
    | "bg"
    | "surface"
    | "surface2"
    | "white"
    | "transparent"
    | "overlay"
    | "overlaySoft"
    | "primary"
    | "code"
    | "placeholder"
    | "success"
    | "danger"
    | "countPill";
  hoverBg?: "subtle" | "white" | "none";
  border?: "none" | "default" | "primaryThick" | "primaryTop" | "bDefault" | "rDefault";
  borderLeft?: "primary";
  rounded?: "none" | "sm" | "md" | "lg" | "xl" | "full";
  shadow?: "none" | "sm" | "md" | "xl";
  tableLayout?: "fixed" | "auto";
  borderCollapse?: "collapse" | "separate";
  borderSpacing?: "none";
  verticalAlign?: "top" | "middle" | "bottom";
  objectFit?: "cover" | "contain" | "fill";
  aspectRatio?: "video" | "photo" | "square" | "card";
  select?: "none" | "auto";
  visibility?: "srOnly" | "visible" | "hidden";
  visibleFrom?: "sm" | "md" | "lg";
  visibleUntil?: "sm" | "md" | "lg";
  flexFrom?: "sm" | "md" | "lg";
  inlineFrom?: "sm" | "md";
  listStyle?: "none" | "disc" | "decimal";
  font?: "heading" | "body" | "inherit";
  fontSize?: "xs" | "sm" | "base" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "hero";
  fontWeight?: "normal" | "medium" | "semibold" | "bold";
  textTransform?: "none" | "uppercase" | "normalCase";
  leading?: "none" | "tight" | "relaxed";
  tracking?: "wide" | "normal";
  italic?: boolean;
  underline?: boolean;
  noUnderline?: boolean;
  opacity?: "muted" | "soft" | "full" | "none" | "hoverReveal";
  color?:
    | "text"
    | "heading"
    | "muted"
    | "white"
    | "whiteMuted"
    | "whiteSoft"
    | "whiteFaint"
    | "inherit"
    | "code"
    | "primary"
    | "black";
  maxWidthViewport?: "viewport95" | "dialog";
  pageGutter?: boolean;
  pageGutterY?: boolean;
  snap?: "start";
  flexNone?: boolean;
  pointerEvents?: "none" | "auto";
  shrink?: 0 | 1;
  grow?: boolean;
  transition?: "colors" | "opacity" | "transform" | "none";
  outline?: "none";
  focusRing?: "primary" | "light" | "dark" | "none";
  hoverScale?: "subtle";
  dropShadow?: boolean;
  gridCols?: 1 | 2 | 3 | 4 | "featured" | "autoFillSpec" | "autoFillGallery" | "taxonomy";
  hoverLift?: boolean;
  absoluteFill?: boolean;
  /** Enables Tailwind `group` for child `group-hover:` / `opacity: hoverReveal`. */
  group?: boolean;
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
  section: "10",
} as const;

const gapMap = {
  none: "gap-0",
  xs: "gap-1",
  sm: "gap-2",
  md: "gap-4",
  lg: "gap-6",
} as const;

const spaceYMap = {
  xs: "space-y-1",
  sm: "space-y-2",
  md: "space-y-3",
  lg: "space-y-4",
  xl: "space-y-8",
  section: "space-y-12",
} as const;

const bgMap = {
  bg: "bg-[var(--color-bg)]",
  surface: "bg-[var(--color-surface)]",
  surface2: "bg-[var(--color-surface-2)]",
  white: "bg-white",
  transparent: "bg-transparent",
  overlay: "bg-black/90",
  overlaySoft: "bg-black/30",
  primary: "bg-[var(--color-primary)]",
  code: "bg-neutral-950",
  placeholder: "bg-neutral-200",
  success: "bg-emerald-600",
  danger: "bg-rose-600",
  countPill: "bg-black/70",
} as const;

const zMap = {
  header: "z-50",
  overlay: "z-[1000]",
  modal: "z-[1001]",
  drawer: "z-[990]",
} as const;

const colorMap = {
  text: "text-[var(--color-text)]",
  heading: "text-[var(--color-heading)]",
  muted: "text-[var(--color-muted)]",
  white: "text-white",
  whiteMuted: "text-white/90",
  whiteSoft: "text-white/80",
  whiteFaint: "text-white/85",
  inherit: "text-inherit",
  code: "text-neutral-100",
  primary: "text-[var(--color-primary)]",
  black: "text-black",
} as const;

const fontSizeMap = {
  xs: "text-xs",
  sm: "text-sm",
  base: "text-base",
  lg: "text-lg",
  xl: "text-xl",
  "2xl": "text-2xl",
  "3xl": "text-3xl",
  "4xl": "text-4xl",
  hero: "text-2xl sm:text-3xl md:text-4xl",
} as const;

/** Maps semantic `sx` tokens → Tailwind classes (atom implementation only). */
export function sxToClassName(sx?: Sx | null): string | undefined {
  if (!sx) return undefined;

  return cn(
    sx.display && displayMap[sx.display],
    sx.position && positionMap[sx.position],
    sx.inset === 0 && "inset-0",
    sx.inset === "x0" && "inset-x-0",
    sx.inset === "y0" && "inset-y-0",
    sx.absoluteFill && "absolute inset-0",
    sx.top === "0" && "top-0",
    sx.top === "full" && "top-full",
    sx.top === "sm" && "top-6",
    sx.left === "0" && "left-0",
    sx.left === "full" && "left-full",
    sx.left === "center" && "left-1/2",
    sx.right === "0" && "right-0",
    sx.right === "sm" && "right-2",
    sx.bottom === "0" && "bottom-0",
    sx.translate === "centerX" && "-translate-x-1/2",
    sx.translate === "centerY" && "-translate-y-1/2",
    sx.translate === "nFullX" && "-translate-x-full",
    sx.overflow && overflowMap[sx.overflow],
    sx.width === "full" && "w-full",
    sx.width === "auto" && "w-auto",
    sx.width === "fit" && "w-fit",
    sx.width === "half" && "w-1/2",
    sx.width === "drawer" && "w-72 max-w-[85vw]",
    sx.width === "carouselSlide" && "w-[260px] sm:w-[300px] lg:w-[340px]",
    sx.width === "rowThumb" && "w-44",
    sx.width === "iconCircle" && "h-14 w-14",
    sx.maxWidth === "full" && "max-w-full",
    sx.maxWidth === "prose" && "max-w-none",
    sx.maxWidth === "page" && "max-w-page",
    sx.maxWidth === "pageWide" && "max-w-page max-w-screen-xl",
    sx.maxWidth === "none" && "max-w-none",
    sx.maxWidth === "md" && "max-w-md",
    sx.maxWidth === "card" && "max-w-[300px]",
    sx.maxWidth === "brand" && "max-w-none",
    sx.maxWidth === "specs" && "max-w-3xl",
    sx.minWidth === 0 && "min-w-0",
    sx.minWidth === "menu" && "min-w-56",
    sx.height === "full" && "h-full",
    sx.height === "auto" && "h-auto",
    sx.height === "header" && "h-12",
    sx.height === "logo" && "h-8",
    sx.height === "logoLg" && "h-14",
    sx.height === "logoSm" && "h-6",
    sx.height === "thumb" && "h-20 w-32",
    sx.height === "rowThumb" && "h-28",
    sx.height === "gallery" && "h-40 sm:h-44 lg:h-48",
    sx.height === "placeholder" && "h-16 w-24",
    sx.minHeight === "screen" && "min-h-screen",
    sx.minHeight === "carousel" && "min-h-0",
    sx.maxHeight === "viewport95" && "max-h-[95vh]",
    sx.maxHeight === "menu" && "max-h-[60vh]",
    sx.maxHeight === "thumbPct" && "max-h-[78%]",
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
    sx.spaceY && spaceYMap[sx.spaceY],
    sx.colSpan === "lg2" && "lg:col-span-2",
    sx.itemsStretch && "items-stretch",
    sx.breakWords && "break-all",
    sx.lineClamp === 2 && "line-clamp-2",
    sx.lineClamp === 3 && "line-clamp-3",
    sx.p && `p-${spaceMap[sx.p]}`,
    sx.px && `px-${spaceMap[sx.px]}`,
    sx.py && `py-${spaceMap[sx.py]}`,
    sx.pt && `pt-${spaceMap[sx.pt]}`,
    sx.pb && `pb-${spaceMap[sx.pb]}`,
    sx.pl && `pl-${spaceMap[sx.pl]}`,
    sx.pr && `pr-${spaceMap[sx.pr]}`,
    sx.m && `m-${spaceMap[sx.m]}`,
    sx.mx === "auto" && "mx-auto",
    sx.mx === "bleed" && "-mx-4 px-4",
    sx.mx && sx.mx !== "auto" && sx.mx !== "bleed" && `mx-${spaceMap[sx.mx]}`,
    sx.my && `my-${spaceMap[sx.my]}`,
    sx.mt === "section" && "mt-10",
    sx.mt && sx.mt !== "section" && `mt-${spaceMap[sx.mt]}`,
    sx.mb && `mb-${spaceMap[sx.mb]}`,
    sx.ml && `ml-${spaceMap[sx.ml]}`,
    sx.mr && `mr-${spaceMap[sx.mr]}`,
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
    sx.hoverBg === "subtle" && "hover:bg-black/5",
    sx.hoverBg === "white" && "hover:bg-white",
    sx.border === "default" && "border border-[var(--color-border)]",
    sx.border === "primaryThick" && "border-b-[3px] border-[var(--color-primary)]",
    sx.border === "primaryTop" && "border-t-2 border-[var(--color-primary)]",
    sx.border === "bDefault" && "border-b border-[var(--color-border)]",
    sx.border === "rDefault" && "border-r border-[var(--color-border)]",
    sx.border === "none" && "border-0",
    sx.borderLeft === "primary" && "border-l-4 border-[var(--color-primary)]",
    sx.rounded === "sm" && "rounded-sm",
    sx.rounded === "md" && "rounded-md",
    sx.rounded === "lg" && "rounded-lg",
    sx.rounded === "xl" && "rounded-2xl",
    sx.rounded === "full" && "rounded-full",
    sx.rounded === "none" && "rounded-none",
    sx.shadow === "sm" && "shadow-[var(--shadow-sm)]",
    sx.shadow === "md" && "shadow-[var(--shadow-md)]",
    sx.shadow === "xl" && "shadow-2xl",
    sx.tableLayout === "fixed" && "table-fixed",
    sx.tableLayout === "auto" && "table-auto",
    sx.borderCollapse === "collapse" && "border-collapse",
    sx.borderCollapse === "separate" && "border-separate",
    sx.borderSpacing === "none" && "border-spacing-0",
    sx.verticalAlign === "top" && "align-top",
    sx.verticalAlign === "middle" && "align-middle",
    sx.verticalAlign === "bottom" && "align-bottom",
    sx.objectFit === "cover" && "object-cover",
    sx.objectFit === "contain" && "object-contain",
    sx.objectFit === "fill" && "object-fill",
    sx.aspectRatio === "video" && "aspect-video",
    sx.aspectRatio === "photo" && "aspect-[3/2]",
    sx.aspectRatio === "square" && "aspect-square",
    sx.aspectRatio === "card" && "aspect-[4/3]",
    sx.select === "none" && "select-none",
    sx.visibility === "srOnly" && "sr-only",
    sx.visibility === "hidden" && "invisible opacity-0 pointer-events-none",
    sx.visibility === "visible" && "visible opacity-100",
    sx.visibleFrom === "sm" && "hidden sm:block",
    sx.visibleFrom === "md" && "hidden md:block",
    sx.visibleFrom === "lg" && "hidden lg:block",
    sx.visibleUntil === "sm" && "sm:hidden",
    sx.visibleUntil === "md" && "md:hidden",
    sx.visibleUntil === "lg" && "lg:hidden",
    sx.flexFrom === "sm" && "hidden sm:flex",
    sx.flexFrom === "md" && "hidden md:flex",
    sx.flexFrom === "lg" && "hidden lg:flex",
    sx.inlineFrom === "sm" && "hidden sm:inline-block",
    sx.inlineFrom === "md" && "hidden md:inline-block",
    sx.listStyle === "none" && "list-none",
    sx.listStyle === "disc" && "list-disc",
    sx.listStyle === "decimal" && "list-decimal",
    sx.font === "heading" && "font-heading",
    sx.font === "body" && "font-body",
    sx.font === "inherit" && "font-inherit",
    sx.fontSize && fontSizeMap[sx.fontSize],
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
    sx.tracking === "wide" && "tracking-[var(--tracking-wide-1)]",
    sx.italic && "italic",
    sx.underline && "underline",
    sx.noUnderline && "no-underline",
    sx.opacity === "muted" && "opacity-80",
    sx.opacity === "soft" && "opacity-90",
    sx.opacity === "full" && "opacity-100",
    sx.opacity === "none" && "opacity-0",
    sx.opacity === "hoverReveal" &&
      "opacity-0 group-hover:opacity-100 transition-opacity duration-300",
    sx.color && colorMap[sx.color],
    sx.maxWidthViewport === "viewport95" && "max-w-[95vw]",
    sx.maxWidthViewport === "dialog" && "w-[min(680px,92vw)]",
    sx.pageGutter && "mx-auto max-w-page px-4 sm:px-6",
    sx.pageGutterY && "mx-auto max-w-page px-4 sm:px-6 py-8",
    sx.snap === "start" && "snap-start",
    sx.flexNone && "flex-none",
    sx.pointerEvents === "none" && "pointer-events-none",
    sx.pointerEvents === "auto" && "pointer-events-auto",
    sx.shrink === 0 && "shrink-0",
    sx.shrink === 1 && "shrink",
    sx.grow && "grow",
    sx.transition === "colors" && "transition-colors",
    sx.transition === "opacity" && "transition-opacity",
    sx.transition === "transform" && "transition-transform",
    sx.outline === "none" && "outline-none",
    sx.focusRing === "primary" &&
      "focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]",
    sx.focusRing === "light" && "focus-visible:ring-2 focus-visible:ring-white/70",
    sx.focusRing === "dark" && "focus-visible:ring-2 focus-visible:ring-black/20",
    sx.hoverScale === "subtle" &&
      "transition-transform duration-200 ease-out hover:scale-[1.01]",
    sx.hoverLift &&
      "transition-transform hover:shadow-md hover:-translate-y-0.5",
    sx.dropShadow && "drop-shadow",
    sx.gridCols === 1 && "grid-cols-1",
    sx.gridCols === 2 && "grid-cols-1 sm:grid-cols-2",
    sx.gridCols === 3 && "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    sx.gridCols === 4 && "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
    sx.gridCols === "featured" && "grid-cols-1 sm:grid-cols-3",
    sx.gridCols === "taxonomy" && "grid-cols-2 gap-4 sm:grid-cols-2 md:grid-cols-3",
    sx.gridCols === "autoFillSpec" &&
      "grid-cols-[repeat(auto-fill,minmax(140px,1fr))]",
    sx.gridCols === "autoFillGallery" &&
      "grid-cols-[repeat(auto-fill,minmax(220px,1fr))]",
    sx.group && "group",
  );
}
