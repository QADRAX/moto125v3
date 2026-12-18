export type MarkdownImageRange = { start: number; end: number };

/**
 * Locate `![alt](url)` in one left-to-right pass. The cached delimiter
 * positions keep it linear on malformed input, unlike an equivalent regex.
 */
export function findMarkdownImages(text: string): MarkdownImageRange[] {
  const ranges: MarkdownImageRange[] = [];
  let bracket = -1;
  let paren = -1;
  let start = text.indexOf("![");

  while (start !== -1) {
    if (bracket < start + 2) bracket = text.indexOf("]", start + 2);
    if (bracket === -1) break;

    let next = start + 2;
    if (text[bracket + 1] === "(") {
      if (paren < bracket + 2) paren = text.indexOf(")", bracket + 2);
      if (paren === -1) break;
      if (paren > bracket + 2) {
        next = paren + 1;
        ranges.push({ start, end: next });
      }
    }
    start = text.indexOf("![", next);
  }

  return ranges;
}

export function replaceMarkdownImages(text: string, by: string): string {
  let out = "";
  let last = 0;
  for (const { start, end } of findMarkdownImages(text)) {
    out += text.slice(last, start) + by;
    last = end;
  }
  return out + text.slice(last);
}
