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
import { ArticleMediaCard } from "../../../molecules/media/ArticleMediaCard/ArticleMediaCard.js";
import { BRAND_ARTICLES_SHOWN } from "./BrandArticlesSection.constants.js";
import type { BrandArticlesSectionProps } from "./BrandArticlesSection.type.js";

/** Latest articles about a brand, with the way to the full listing. */
export function BrandArticlesSection({
  id,
  brand,
  articles,
  total,
  allHref,
}: BrandArticlesSectionProps) {
  const m = useUiMessages();
  const { Link } = useUi();
  const shown = articles.slice(0, BRAND_ARTICLES_SHOWN);

  return (
    <Section id={id} scrollMargin="dock">
      <SectionHeading>
        {formatMessage(m.brands.articlesTitle, { brand })}
      </SectionHeading>
      <Grid columns={1} columnsSm={2} columnsLg={3} gap="lg">
        {shown.map((article) => (
          <ArticleMediaCard key={article.documentId} article={article} />
        ))}
      </Grid>
      {total > shown.length ? (
        <Stack direction="row" justify="center" mt="lg">
          <Button component={Link} href={allHref} variant="outlined">
            {formatMessage(m.brands.articlesAll, { count: total })}
          </Button>
        </Stack>
      ) : null}
    </Section>
  );
}
