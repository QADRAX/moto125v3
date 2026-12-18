import { findMarkdownImages } from "./markdownImages.js";

/**
 * Ensures markdown images outside GFM tables (and code fences) sit in their
 * own paragraph so inline/legacy content cannot share a line with body text.
 *
 * Leaves table rows, fenced code, and list items untouched.
 */
export function isolateMarkdownBlockImages(markdown: string): string {
  if (!markdown) return markdown;

  const lines = markdown.split(/\r?\n/);
  const out: string[] = [];
  let inFence = false;
  let inTable = false;

  const isTableLine = (trimmed: string) =>
    trimmed.startsWith("|") ||
    (trimmed.includes("|") && /^[\s:|-]+$/.test(trimmed));
  const isListItem = (line: string) => /^\s*(?:[-*+]|\d+[.)])\s+/.test(line);
  const isFence = (trimmed: string) =>
    trimmed.startsWith("```") || trimmed.startsWith("~~~");

  const pushBlankIfNeeded = () => {
    if (out.length > 0 && out[out.length - 1]!.trim() !== "") {
      out.push("");
    }
  };

  for (const line of lines) {
    const trimmed = line.trim();

    if (isFence(trimmed)) {
      inFence = !inFence;
      inTable = false;
      out.push(line);
      continue;
    }

    if (inFence) {
      out.push(line);
      continue;
    }

    if (trimmed === "") {
      inTable = false;
      out.push(line);
      continue;
    }

    if (isTableLine(trimmed)) {
      inTable = true;
      out.push(line);
      continue;
    }

    if (inTable) {
      // Non-table line ends the table block.
      inTable = false;
    }

    const images = isListItem(line) ? [] : findMarkdownImages(line);
    if (images.length === 0) {
      out.push(line);
      continue;
    }

    const parts: string[] = [];
    let last = 0;
    for (const { start, end } of images) {
      const before = line.slice(last, start).trim();
      if (before) parts.push(before);
      parts.push(line.slice(start, end));
      last = end;
    }
    const after = line.slice(last).trim();
    if (after) parts.push(after);

    for (const part of parts) {
      pushBlankIfNeeded();
      out.push(part);
      out.push("");
    }
  }

  const joined = out.join("\n").replace(/\n{3,}/g, "\n\n");
  let from = 0;
  let to = joined.length;
  while (from < to && joined[from] === "\n") from += 1;
  while (to > from && joined[to - 1] === "\n") to -= 1;
  return joined.slice(from, to);
}
