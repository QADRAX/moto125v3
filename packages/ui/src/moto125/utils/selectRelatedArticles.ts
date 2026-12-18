import type { Article } from "@moto125/domain-types";

function articleTime(a: Article): number {
  const d =
    a.publicationDate ?? a.publishedAt ?? a.createdAt ?? a.updatedAt ?? "";
  return d ? Date.parse(d) || 0 : 0;
}

function byTimeDesc(a: Article, b: Article): number {
  return articleTime(b) - articleTime(a);
}

/**
 * Picks related articles using shared tags and recency — parity with moto125-ui.
 * Single pass over the pool; sorts only the candidate subsets needed.
 */
export function selectRelatedArticles(
  all: Article[],
  current: Article,
  minItems: number,
  maxItems: number,
): Article[] {
  const currentId = current.id;
  const currentTags = new Set(
    (current.tags ?? [])
      .map((t) => (t.Value ?? "").trim().toLowerCase())
      .filter(Boolean),
  );

  const tagged: Article[] = [];
  const others: Article[] = [];

  for (const a of all) {
    if (a.id === currentId || a.visible === false) continue;
    if (currentTags.size) {
      const tags = a.tags ?? [];
      let shared = false;
      for (const t of tags) {
        const v = (t.Value ?? "").trim().toLowerCase();
        if (v && currentTags.has(v)) {
          shared = true;
          break;
        }
      }
      if (shared) tagged.push(a);
      else others.push(a);
    } else {
      others.push(a);
    }
  }

  tagged.sort(byTimeDesc);

  const picked: Article[] = [];
  const used = new Set<number>();
  const limit = Math.max(0, maxItems);

  for (const a of tagged) {
    if (picked.length >= limit) break;
    picked.push(a);
    used.add(a.id);
  }

  if (picked.length < Math.max(0, minItems)) {
    others.sort(byTimeDesc);
    for (const a of others) {
      if (picked.length >= limit) break;
      if (used.has(a.id)) continue;
      picked.push(a);
      used.add(a.id);
    }
  }

  return picked;
}
