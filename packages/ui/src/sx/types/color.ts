export type ColorSx = {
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
    | "danger";
  hoverBg?: "subtle" | "white" | "none";
  border?:
    | "none"
    | "default"
    | "primaryThick"
    | "primaryTop"
    | "bDefault"
    | "rDefault";
  borderLeft?: "primary";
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
  opacity?: "muted" | "soft" | "full" | "none" | "hoverReveal";
};
