import { Text } from "../../../generic/atoms/typography/Text/Text.js";
import type { HeroMetaProps } from "./HeroMeta.type.js";

/** Inline meta row under article hero title (dates, authors, badges). */
export function HeroMeta({ children }: HeroMetaProps) {
  return (
    <Text
      component="p"
      variant="caption"
      tone="whiteMuted"
      mt="sm"
      mb="none"
    >
      {children}
    </Text>
  );
}
