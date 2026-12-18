"use client";

import {
  useUi,
  useUiMessages,
} from "../../../../../contexts/UiProvider/UiProvider.js";
import { formatMessage } from "../../../../../messages/merge.js";
import { Button } from "../../../../shared/atoms/actions/Button/Button.js";
import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { Section } from "../../../../shared/molecules/content/Section/Section.js";
import { SectionHeading } from "../../../../shared/molecules/content/SectionHeading/SectionHeading.js";
import { Grid } from "../../../../shared/molecules/layout/Grid/Grid.js";
import { RelatedArticlesList } from "../../../molecules/article/RelatedArticlesList/RelatedArticlesList.js";
import { ArticleMediaCard } from "../../../molecules/media/ArticleMediaCard/ArticleMediaCard.js";
import {
  MOTO_ARTICLES_SHOWN,
  MOTO_MENTIONS_SHOWN,
} from "./MotoArticlesSection.constants.js";
import type { MotoArticlesSectionProps } from "./MotoArticlesSection.type.js";

/** Tests and news of the moto as cards; articles that only mention it, below. */
export function MotoArticlesSection({
  id,
  about,
  mentions,
  total,
  allHref,
}: MotoArticlesSectionProps) {
  const m = useUiMessages();
  const { Link } = useUi();
  const shown = about.slice(0, MOTO_ARTICLES_SHOWN);
  const hasMore = total > shown.length + mentions.length;

  return (
    <Section id={id} scrollMargin="dock">
      {shown.length > 0 ? (
        <>
          <SectionHeading>{m.motos.articlesTitle}</SectionHeading>
          <Grid columns={1} columnsSm={2} columnsLg={3} gap="lg">
            {shown.map((article) => (
              <ArticleMediaCard key={article.documentId} article={article} />
            ))}
          </Grid>
        </>
      ) : null}
      <RelatedArticlesList
        articles={mentions}
        limit={MOTO_MENTIONS_SHOWN}
        headingLevel={shown.length > 0 ? 3 : 2}
        labels={{
          title: m.motos.mentionsTitle,
          fallbackTitle: m.related.articleFallback,
          loadMore: m.common.loadMore,
          loadMoreAria: m.common.loadMoreAria,
        }}
      />
      {hasMore ? (
        <Stack direction="row" justify="center" mt="lg">
          <Button component={Link} href={allHref} variant="outlined">
            {formatMessage(m.brands.articlesAll, { count: total })}
          </Button>
        </Stack>
      ) : null}
    </Section>
  );
}
