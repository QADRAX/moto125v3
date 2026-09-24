"use client";

import * as React from "react";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { ArticleMarkdown } from "../../../molecules/content/ArticleMarkdown/ArticleMarkdown.js";
import { FortalezasDebilidadesBlock } from "../../../molecules/specs/FortalezasDebilidadesBlock/FortalezasDebilidadesBlock.js";
import { PrestacionesBlock } from "../../../molecules/specs/PrestacionesBlock/PrestacionesBlock.js";
import { ArticleVideoSection } from "../../../molecules/article/ArticleVideoSection/ArticleVideoSection.js";
import { ArticleRelatedMotosSection } from "../../../molecules/article/ArticleRelatedMotosSection/ArticleRelatedMotosSection.js";
import { ArticleRelatedCompaniesSection } from "../../../molecules/article/ArticleRelatedCompaniesSection/ArticleRelatedCompaniesSection.js";
import type { ArticleContentProps } from "./ArticleContent.type.js";

/**
 * Article body orchestrator: CMS blocks + optional video and related entity sections.
 */
export function ArticleContent({
  blocks,
  youtubeLink,
  youtubeTitle,
  motos,
  companies,
  markdownComponents,
}: ArticleContentProps) {
  if (!blocks?.length && !youtubeLink && !motos?.length && !companies?.length) {
    return null;
  }

  return (
    <Stack gap="lg">
      {(blocks ?? []).map((block) => {
        switch (block.__component) {
          case "article-content.text-content":
            return (
              <Box key={`b-${block.id}`}>
                <ArticleMarkdown
                  source={block.Text ?? ""}
                  components={markdownComponents}
                />
              </Box>
            );
          case "article-content.prestaciones":
            return block.prestaciones ? (
              <PrestacionesBlock
                key={`b-${block.id}`}
                prestaciones={block.prestaciones}
              />
            ) : null;
          case "article-content.fortalezas-debilidades":
            return (
              <FortalezasDebilidadesBlock
                key={`b-${block.id}`}
                fortalezas={block.Fortalezas}
                debilidades={block.Debilidades}
              />
            );
          case "article-content.image-grid-content":
            return null;
          default:
            return null;
        }
      })}

      {youtubeLink ? (
        <ArticleVideoSection src={youtubeLink} title={youtubeTitle} />
      ) : null}

      {motos?.length ? <ArticleRelatedMotosSection motos={motos} /> : null}

      {companies?.length ? (
        <ArticleRelatedCompaniesSection companies={companies} />
      ) : null}
    </Stack>
  );
}
