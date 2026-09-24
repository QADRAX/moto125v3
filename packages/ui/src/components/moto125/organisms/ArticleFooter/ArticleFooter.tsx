"use client";

import * as React from "react";
import type { Article } from "@moto125/domain-types";
import { Box } from "../../../generic/atoms/Box/Box.js";
import { Badge } from "../../../generic/atoms/Badge/Badge.js";
import type { ArticleFooterProps } from "./ArticleFooter.type.js";

/** Article tags footer — parity with moto125-ui ArticleFooter. */
export function ArticleFooter({ article, className }: ArticleFooterProps) {
  if (!article.tags?.length) return null;

  return (
    <Box
      component="footer"
      variant="sectionSpaced"
      className={className}
    >
      <Box variant="badgeRow">
        {article.tags.map((t) => (
          <Badge key={t.id} variant="outlined" color="default">
            {t.Value ?? "#tag"}
          </Badge>
        ))}
      </Box>
    </Box>
  );
}

export type { Article };
