"use client";

import * as React from "react";
import type { Article } from "@moto125/domain-types";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Badge } from "../../../../generic/atoms/feedback/Badge/Badge.js";
import type { ArticleFooterProps } from "./ArticleFooter.type.js";

/** Tag badges shown below article content. */
export function ArticleFooter({ article, className }: ArticleFooterProps) {
  if (!article.tags?.length) return null;

  return (
    <Box
      component="footer"
      sx={{ mt: "section", spaceY: "md" }}
      className={className}
    >
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: "sm" }}>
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
