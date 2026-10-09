import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import type { HeroTitleProps } from "./HeroTitle.type.js";

/** Article hero primary title — thin domain wrapper over Heading. */
export function HeroTitle({ children }: HeroTitleProps) {
  return (
    <Heading level={1} appearance="heroArticle">
      {children}
    </Heading>
  );
}
