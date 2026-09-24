"use client";

import * as React from "react";
import type { Article } from "@moto125/domain-types";
import { Box } from "../../../generic/atoms/Box/Box.js";
import { Badge } from "../../../generic/atoms/Badge/Badge.js";
import { cn } from "../../../../utils/cn.js";
import type { ArticleFooterProps } from "./ArticleFooter.type.js";

/** Article tags footer — parity with moto125-ui ArticleFooter. */
export function ArticleFooter({ article, className }: ArticleFooterProps) {
  if (!article.tags?.length) return null;

  return (
    <Box
      component="footer"
      className={cn("mt-10 space-y-4", className)}
    >
      <Box className="flex flex-wrap gap-2">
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
