import type { Meta, StoryObj } from "@storybook/react";
import { PageShell } from "../PageShell";
import { SearchView } from "../../components/moto125/organisms/search/SearchView/SearchView";
import { listArticles } from "@moto125/ui-fixtures/loaders";

type StoryArgs = { query: string; page: number };

function pageLink(q: string, p: number) {
  const sp = new URLSearchParams();
  if (q) sp.set("q", q);
  if (p > 1) sp.set("p", String(p));
  const qs = sp.toString();
  return qs ? `/buscar?${qs}` : "/buscar";
}

const meta: Meta<StoryArgs> = {
  title: "Pages/Buscar",
  parameters: { layout: "fullscreen" },
  args: { query: "scooter", page: 1 },
};
export default meta;

export const SinQuery: StoryObj<StoryArgs> = {
  name: "Sin query",
  render: () => (
    <PageShell>
      <SearchView query="" results={[]} total={0} rangeStart={1} />
    </PageShell>
  ),
};

export const ConResultados: StoryObj<StoryArgs> = {
  name: "Con resultados",
  render: ({ query, page }) => {
    const q = query || "a";
    const all = listArticles({ withCover: true }).filter((a) =>
      (a.title ?? a.slug).toLowerCase().includes(q.toLowerCase()),
    );
    const pageSize = 10;
    const totalPages = Math.max(1, Math.ceil(all.length / pageSize));
    const safePage = Math.min(Math.max(1, page), totalPages);
    const start = (safePage - 1) * pageSize;
    const slice = all.slice(start, start + pageSize);
    return (
      <PageShell>
        <SearchView
          query={q}
          results={slice.map((article) => ({ article }))}
          total={all.length}
          rangeStart={all.length ? start + 1 : 1}
          pagination={
            totalPages > 1
              ? {
                  page: safePage,
                  totalPages,
                  hrefForPage: (p) => pageLink(q, p),
                }
              : undefined
          }
        />
      </PageShell>
    );
  },
};
