export type SpaceScale = "none" | "xs" | "sm" | "md" | "lg" | "xl";

export type SpaceSx = {
  gap?: SpaceScale;
  spaceY?: SpaceScale;
  p?: SpaceScale;
  px?: SpaceScale;
  py?: SpaceScale;
  pt?: SpaceScale;
  pb?: SpaceScale;
  pl?: SpaceScale;
  pr?: SpaceScale;
  m?: SpaceScale;
  mx?: SpaceScale | "auto" | "pull";
  my?: SpaceScale;
  mt?: SpaceScale;
  mb?: SpaceScale;
  ml?: SpaceScale;
  mr?: SpaceScale;
};
