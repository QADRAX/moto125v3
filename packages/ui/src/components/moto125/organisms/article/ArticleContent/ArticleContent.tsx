"use client";

import * as React from "react";
import { useUi } from "../../../../../contexts/UiProvider/UiProvider.js";
import { normalizeYouTube } from "../../../../../utils/normalizeYouTube.js";
import { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { ArticleMarkdown } from "../../content/ArticleMarkdown/ArticleMarkdown.js";
import { FortalezasDebilidadesBlock } from "../../../molecules/moto/FortalezasDebilidadesBlock/FortalezasDebilidadesBlock.js";
import { PrestacionesBlock } from "../../../molecules/moto/PrestacionesBlock/PrestacionesBlock.js";
import { ArticleVideoSection } from "../../../molecules/article/ArticleVideoSection/ArticleVideoSection.js";
import { ArticleRelatedMotosSection } from "../../../molecules/article/ArticleRelatedMotosSection/ArticleRelatedMotosSection.js";
import { ArticleRelatedCompaniesSection } from "../../../molecules/article/ArticleRelatedCompaniesSection/ArticleRelatedCompaniesSection.js";
import type { ArticleContentProps } from "./ArticleContent.type.js";

/**
 * Article body composer: CMS blocks, then the video, the motos and the brands
 * it is about.
 * Organism: composes the `ArticleMarkdown` organism and the article/moto blocks.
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
  },
  ref,
) {
  const { Link } = useUi();
  const video =
    youtubeLink && normalizeYouTube(youtubeLink).embedUrl ? youtubeLink : null;

  if (!blocks?.length && !video && !motos?.length && !companies?.length) {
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
                labels={labels.prestaciones}
              />
            ) : null;
          case "article-content.fortalezas-debilidades":
            return (
              <FortalezasDebilidadesBlock
                key={`b-${block.id}`}
                fortalezas={block.Fortalezas}
                debilidades={block.Debilidades}
                labels={labels.fortalezas}
              />
            );
          case "article-content.image-grid-content":
            return null;
          default:
            return null;
        }
      })}

      {video ? (
        <ArticleVideoSection
          src={video}
          title={youtubeTitle ?? labels.videoEmbed}
          heading={labels.videoTitle}
        />
      ) : null}

      {motos?.length ? (
        <ArticleRelatedMotosSection
          motos={motos}
          heading={
            motos.length === 1 ? labels.relatedMoto : labels.relatedMotos
          }
          sheetLabels={labels.motoSheet}
          Link={Link}
        />
      ) : null}

      {companies?.length ? (
        <ArticleRelatedCompaniesSection
          companies={companies}
          heading={
            companies.length === 1
              ? labels.relatedCompany
              : labels.relatedCompanies
          }
          sheetLabels={labels.brandSheet}
          Link={Link}
        />
      ) : null}
    </Stack>
  );
});
