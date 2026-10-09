"use client";

import * as React from "react";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { ArticleMarkdown } from "../../../organisms/content/ArticleMarkdown/ArticleMarkdown.js";
import { FortalezasDebilidadesBlock } from "../../moto/FortalezasDebilidadesBlock/FortalezasDebilidadesBlock.js";
import { PrestacionesBlock } from "../../moto/PrestacionesBlock/PrestacionesBlock.js";
import { ArticleVideoSection } from "../ArticleVideoSection/ArticleVideoSection.js";
import { ArticleRelatedMotosSection } from "../ArticleRelatedMotosSection/ArticleRelatedMotosSection.js";
import { ArticleRelatedCompaniesSection } from "../ArticleRelatedCompaniesSection/ArticleRelatedCompaniesSection.js";
import type { ArticleContentProps } from "./ArticleContent.type.js";

/**
 * Article body composer: CMS blocks + optional video and related entity sections.
 * Note: imports `ArticleMarkdown` organism (layer debt until Markdown is demoted).
 */
export const ArticleContent = React.forwardRef<
  HTMLDivElement,
  ArticleContentProps
>(function ArticleContent(
  {
    blocks,
    youtubeLink,
    youtubeTitle,
    motos,
    companies,
    labels,
    markdownComponents,
    showVideo = true,
    showRelated = true,
  },
  ref,
) {
  const showVideoSection = showVideo && Boolean(youtubeLink);
  const showMotos = showRelated && Boolean(motos?.length);
  const showCompanies = showRelated && Boolean(companies?.length);

  if (
    !blocks?.length &&
    !showVideoSection &&
    !showMotos &&
    !showCompanies
  ) {
    return null;
  }

  return (
    <Stack ref={ref} gap="lg" data-article-body="">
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

      {showVideoSection ? (
        <ArticleVideoSection
          src={youtubeLink!}
          title={youtubeTitle ?? labels.videoEmbed}
          heading={labels.videoTitle}
        />
      ) : null}

      {showMotos ? (
        <ArticleRelatedMotosSection
          motos={motos!}
          heading={labels.relatedMotos}
        />
      ) : null}

      {showCompanies ? (
        <ArticleRelatedCompaniesSection
          companies={companies!}
          heading={labels.relatedCompanies}
        />
      ) : null}
    </Stack>
  );
});
