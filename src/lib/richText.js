// A small text format for newsletter issues, shared by the web page and the
// email so both show the same thing. Inside any text: **bold**, *italic* and
// [link text](https://…). No nesting and no raw HTML.
//
// An issue section is { heading?, blocks: [] }. A block is one of:
//   "text"                                      a paragraph
//   { type: "note", text }                      a small grey line (source notes)
//   { type: "list", items: [], ordered? }       a bullet or numbered list
//   { type: "table", head: [], rows: [[]] }     a simple table
//   { type: "figure", src, alt, width, height } an image under public/media/;
//                                               use PNG or JPG (mail apps don't show WebP)

const INLINE = /\*\*(.+?)\*\*|\*(.+?)\*|\[([^\]]+)\]\(([^)\s]+)\)/g;

// "A **b** [c](u)" → [{ type: "text", text: "A " }, { type: "strong", text: "b" }, …]
export function parseInline(text) {
  const nodes = [];
  let last = 0;
  for (const m of text.matchAll(INLINE)) {
    if (m.index > last) nodes.push({ type: "text", text: text.slice(last, m.index) });
    if (m[1] !== undefined) nodes.push({ type: "strong", text: m[1] });
    else if (m[2] !== undefined) nodes.push({ type: "em", text: m[2] });
    else nodes.push({ type: "link", text: m[3], href: m[4] });
    last = m.index + m[0].length;
  }
  if (last < text.length) nodes.push({ type: "text", text: text.slice(last) });
  return nodes;
}

// Text without the markup, links written as "text (url)" when withUrls is set.
export const plainText = (text, { withUrls = false } = {}) =>
  parseInline(text)
    .map((n) => (withUrls && n.type === "link" ? `${n.text} (${n.href})` : n.text))
    .join("");

// Every piece of reader-facing text in a block, for word counts.
export function blockTexts(block) {
  if (typeof block === "string") return [block];
  switch (block.type) {
    case "note":
      return [block.text];
    case "list":
      return block.items;
    case "table":
      return [...block.head, ...block.rows.flat()];
    default:
      return [];
  }
}
