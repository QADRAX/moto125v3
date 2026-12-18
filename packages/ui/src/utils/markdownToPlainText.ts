import { replaceMarkdownImages } from "./markdownImages.js";

/** Drop HTML tags; any leftover angle bracket goes too, so no tag can remain. */
function stripTags(text: string): string {
  let out = "";
  let i = 0;
  while (i < text.length) {
    const char = text[i]!;
    if (char === "<" && /[a-z/!]/i.test(text[i + 1] ?? "")) {
      const end = text.indexOf(">", i);
      if (end === -1) return out + text.slice(i).replace(/[<>]/g, "");
      i = end + 1;
      continue;
    }
    if (char !== "<" && char !== ">") out += char;
    i += 1;
  }
  return out;
}

/** Remove images and keep only the text of links. */
export function unwrapMarkdownLinks(markdown: string): string {
  return replaceMarkdownImages(markdown, "").replace(
    /\[([^[\]]*)\]\([^()]*(?:\([^()]*\)[^()]*)?\)/g,
    "$1",
  );
}

/** Readable text of a markdown fragment: link texts stay, markup goes. */
export function markdownToPlainText(markdown: string): string {
  const text = unwrapMarkdownLinks(markdown).replace(
    /^[ \t]*(?:#{1,6}|[-+*])[ \t]+/gm,
    "",
  );
  return stripTags(text)
    .replace(/[*_`#]/g, "")
    .trim();
}
