"use client";

import * as React from "react";
import type { Article } from "@moto125/domain-types";
import { Footer } from "../../../../generic/atoms/layout/Footer/Footer.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Badge } from "../../../../generic/atoms/feedback/Badge/Badge.js";
import type { ArticleFooterProps } from "./ArticleFooter.type.js";

/** Tag chips shown below article content (moto125-ui ArticleFooter parity). */
export function ArticleFooter({ article }: ArticleFooterProps) {
  if (!article.tags?.length) return null;

  return (
    <Footer variant="plain" mt="xl">
      <Stack direction="row" gap="sm" wrap>
        {article.tags.map((t) => (
          <Badge key={t.id} variant="tag" color="default">
            {t.Value ?? "#tag"}
          </Badge>
        ))}
      </Stack>
    </Footer>
  );
}

export type { Article };
