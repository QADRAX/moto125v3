import { Text } from "../../../generic/atoms/typography/Text/Text.js";
import type { HeroMetaItemProps } from "./HeroMetaItem.type.js";

/** Single meta line in article hero (date, author, …). */
export function HeroMetaItem({ children }: HeroMetaItemProps) {
  return (
    <Text
      component="span"
      variant="caption"
      tone="whiteMuted"
    >
      {children}
    </Text>
  );
}
