import { Anchor } from "../../../atoms/actions/Anchor/Anchor.js";
import { ChevronRightIcon } from "../../../atoms/icons/ChevronRightIcon.js";
import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import type { MoreLinkProps } from "./MoreLink.type.js";

/** Link at the end of a section title, to the whole list. */
export function MoreLink({ href, label, Link = "a" }: MoreLinkProps) {
  return (
    <Anchor
      component={Link}
      href={href}
      typography="label"
      tone="primary"
      underline="hover"
      shrink={0}
    >
      <Stack component="span" direction="row" align="center" gap="xs">
        {label}
        <ChevronRightIcon size={16} />
      </Stack>
    </Anchor>
  );
}
