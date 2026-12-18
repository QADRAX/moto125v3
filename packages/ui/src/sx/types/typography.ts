export type TypographySx = {
  font?: "heading" | "body" | "inherit";
  fontSize?: "xs" | "sm" | "base" | "lg" | "xl" | "2xl" | "3xl" | "4xl";
  fontWeight?: "normal" | "medium" | "semibold" | "bold";
  textTransform?: "none" | "uppercase" | "normalCase";
  leading?: "none" | "tight" | "relaxed";
  tracking?: "wide" | "normal";
  italic?: boolean;
  underline?: boolean;
  noUnderline?: boolean;
  textAlign?: "left" | "center" | "right";
};
