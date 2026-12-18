import { Text } from "../../typography/Text/Text.js";
import type { MenuOptionCheckProps } from "./MenuOptionCheck.type.js";

/** Decorative ✓ mark for a `MenuOption`; invisible (not removed) when unchecked. */
export function MenuOptionCheck({ checked, accent = false }: MenuOptionCheckProps) {
  return (
    <Text
      component="span"
      variant="meta"
      tone={checked && accent ? "primary" : undefined}
      shrink={0}
      opacity={checked ? "full" : "none"}
      mb="none"
      aria-hidden
    >
      ✓
    </Text>
  );
}
