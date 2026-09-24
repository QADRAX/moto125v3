import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Pagination } from "../../../../generic/molecules/navigation/Pagination/Pagination.js";
import { ArticleEmphasisGrid } from "../../../molecules/media/ArticleEmphasisGrid/ArticleEmphasisGrid.js";
import type { ArticlesListViewProps } from "./ArticlesListView.type.js";

/** Articles index / type / paginated list view. */
export function ArticlesListView({
  title,
  articles,
  pagination,
  allEmphasis = true,
  titleVisuallyHidden = false,
}: ArticlesListViewProps) {
  return (
    <Container>
      <Heading
        level={1}
        appearance="page"
        mb="md"
        visibility={titleVisuallyHidden ? "srOnly" : undefined}
      >
        {title}
      </Heading>
      <ArticleEmphasisGrid articles={articles} allEmphasis={allEmphasis} />
      {pagination ? (
        <Box mt="lg">
          <Pagination
            page={pagination.page}
            totalPages={pagination.totalPages}
            baseHref={pagination.baseHref}
            hrefForPage={pagination.hrefForPage}
          />
        </Box>
      ) : null}
    </Container>
  );
}
