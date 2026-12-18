"use client";

import { Anchor } from "../../../atoms/actions/Anchor/Anchor.js";
import { Nav } from "../../../atoms/layout/Nav/Nav.js";
import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import { useActiveSection } from "../../../../../hooks/useActiveSection.js";
import type { SectionNavProps } from "./SectionNav.type.js";

/** In-page section links with scroll-spy. Sealed: one fixed look. */
export function SectionNav({ items, ariaLabel }: SectionNavProps) {
  const active = useActiveSection(items.map((item) => item.id));

  return (
    <Nav aria-label={ariaLabel}>
      <Stack direction="row" align="center" nowrap>
        {items.map((item) => (
          <Anchor
            key={item.id}
            href={`#${item.id}`}
            variant="sectionNav"
            aria-current={item.id === active ? "location" : undefined}
          >
            {item.label}
            {item.count != null ? (
              <Text
                component="span"
                variant="meta"
                inlineFrom="md"
                opacity="full"
                mb="none"
              >
                {item.count}
              </Text>
            ) : null}
          </Anchor>
        ))}
      </Stack>
    </Nav>
  );
}
