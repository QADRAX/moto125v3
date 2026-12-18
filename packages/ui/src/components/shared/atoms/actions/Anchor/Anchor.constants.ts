import type {
  TypeColor,
  TypeScale,
} from "../../typography/shared/typeScale.js";

export const defaultToneForTypography: Record<
  TypeScale,
  TypeColor | undefined
> = {
  body: "default",
  muted: "muted",
  caption: "muted",
  overline: "muted",
  meta: "muted",
  label: "primary",
  subtitle: "heading",
  micro: "heading",
};
