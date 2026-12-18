export type ProsConsHeadingOwnProps = {
  /** `pro` → green ✓ badge, `con` → red ✕ badge. */
  kind: "pro" | "con";
  label: string;
};

export type ProsConsHeadingProps = ProsConsHeadingOwnProps;
