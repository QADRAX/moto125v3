import { NextRequest, NextResponse } from "next/server";
import { parseSearchQuery, suggestArticles } from "@moto125/ui";
import { getMirrorState } from "@/server/dataMirror";
import { projectArticlesForListCard } from "@/server/projectArticleCard";

const MAX_SUGGESTIONS = 5;

/** Article suggestions for the search dialog. Empty `q` = latest articles. */
export async function GET(req: NextRequest) {
  const q = parseSearchQuery(req.nextUrl.searchParams.get("q"));
  const state = await getMirrorState();
  const { articles, total } = suggestArticles(
    state?.data?.articles,
    q,
    MAX_SUGGESTIONS,
  );
  return NextResponse.json(
    { articles: projectArticlesForListCard(articles), total },
    { headers: { "Cache-Control": "public, max-age=60" } },
  );
}
