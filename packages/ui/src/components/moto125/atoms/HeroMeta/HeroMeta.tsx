import { Stack } from "../../../generic/atoms/layout/Stack/Stack.js";
import type { HeroMetaProps } from "./HeroMeta.type.js";

/** Inline meta row under article hero title (dates, authors, badges). */
export function HeroMeta({ children }: HeroMetaProps) {
  return (
    <Stack
      component="p"
      direction="row"
      wrap
      align="center"
      gap="sm"
      mt="sm"
    >
      {children}
    </Stack>
  );
}
