import { Text } from "../../typography/Text/Text.js";
import type { MenuOptionLabelProps } from "./MenuOptionLabel.type.js";

/** Truncating, growing label inside a `MenuOption` row. */
export function MenuOptionLabel({ children, tone = "inherit" }: MenuOptionLabelProps) {
  return (
    <Text
      component="span"
      variant="label"
      weight="medium"
      truncate
      grow
      minWidthZero
      tone={tone}
      mb="none"
    >
      {children}
    </Text>
  );
}
