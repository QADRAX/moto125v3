"use client";

import * as React from "react";
import { Box } from "../../../generic/atoms/Box/Box.js";
import { SectionHeader } from "../../../generic/molecules/SectionHeader/SectionHeader.js";
import { Markdown } from "../../../generic/molecules/Markdown/Markdown.js";
import { YouTubeEmbed } from "../../../generic/molecules/YouTubeEmbed/YouTubeEmbed.js";
import { Stack } from "../../../generic/atoms/Stack/Stack.js";
import { FortalezasDebilidadesBlock } from "../FortalezasDebilidadesBlock/FortalezasDebilidadesBlock.js";
import { PrestacionesBlock } from "../PrestacionesBlock/PrestacionesBlock.js";
import { MotoMediaCard } from "../MotoMediaCard/MotoMediaCard.js";
import { CompanyMediaCard } from "../CompanyMediaCard/CompanyMediaCard.js";
import type { ArticleContentProps } from "./ArticleContent.type.js";

/**
 * Article body blocks — parity with moto125-ui ArticleContent
 * (markdown, pros/contras, prestaciones, youtube, motos, marcas).
 */
export function ArticleContent({
  blocks,
  youtubeLink,
  youtubeTitle,
  motos,
  companies,
  className,
}: ArticleContentProps) {
  if (!blocks?.length && !youtubeLink && !motos?.length && !companies?.length) {
    return null;
  }

  return (
    <Stack gap="lg" className={className}>
      {(blocks ?? []).map((block) => {
        switch (block.__component) {
          case "article-content.text-content":
            return (
              <Box key={`b-${block.id}`}>
                <Markdown source={block.Text} />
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
        <Box component="section" variant="articleSection">
          <SectionHeader>Vídeo de Youtube</SectionHeader>
          <YouTubeEmbed src={youtubeLink} title={youtubeTitle ?? "Vídeo"} />
        </Box>
      ) : null}

      {motos?.length ? (
        <Box component="section">
          <SectionHeader>Motos de este artículo</SectionHeader>
          <Box variant="articleMediaRow">
            {motos.map((m) => (
              <Box key={m.documentId ?? m.id} variant="articleMediaItem">
                <MotoMediaCard moto={m} />
              </Box>
            ))}
          </Box>
        </Box>
      ) : null}

      {companies?.length ? (
        <Box component="section">
          <SectionHeader>Marcas de este artículo</SectionHeader>
          <Box variant="articleMediaRow">
            {companies.map((c) => (
              <Box key={c.documentId ?? c.id} variant="articleMediaItem">
                <CompanyMediaCard company={c} />
              </Box>
            ))}
          </Box>
        </Box>
      ) : null}
    </Stack>
  );
}
