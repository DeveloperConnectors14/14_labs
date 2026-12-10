"use client";

import Image from "next/image";
import { Box, Typography } from "@mui/material";
import { parseInline } from "@/lib/richText";
import { CARD_RADIUS, FONT_MONO } from "@/theme/tokens";

// Renders an issue section's blocks (format in src/lib/richText.js).

const linkSx = {
  color: "text.primary",
  textDecorationColor: (theme) => theme.palette.secondary.main,
  textUnderlineOffset: "3px",
  "&:hover": { color: "text.secondary" },
};

export function InlineText({ text }) {
  return parseInline(text).map((node, i) => {
    switch (node.type) {
      case "strong":
        return <Box component="strong" key={i} sx={{ fontWeight: 600 }}>{node.text}</Box>;
      case "em":
        return <em key={i}>{node.text}</em>;
      case "link":
        return (
          <Box component="a" key={i} href={node.href} target="_blank" rel="noopener noreferrer" sx={linkSx}>
            {node.text}
          </Box>
        );
      default:
        return node.text;
    }
  });
}

function List({ items, ordered }) {
  return (
    <Box component={ordered ? "ol" : "ul"} sx={{ listStyle: "none", p: 0, m: 0, display: "flex", flexDirection: "column", gap: 1.5 }}>
      {items.map((item, i) => (
        <Typography key={i} component="li" variant="body1" color="text.primary" sx={{ display: "flex", gap: 1.5 }}>
          <Box
            component="span"
            aria-hidden
            sx={{ color: "secondary.main", flexShrink: 0, ...(ordered && { fontFamily: FONT_MONO, fontWeight: 600, minWidth: "1.5em" }) }}
          >
            {ordered ? `${i + 1}.` : "—"}
          </Box>
          <span><InlineText text={item} /></span>
        </Typography>
      ))}
    </Box>
  );
}

const cellSx = { textAlign: "left", py: 1.25, pr: 2, borderBottom: 1, borderColor: "divider", verticalAlign: "top" };

function Table({ head, rows }) {
  return (
    <Box sx={{ overflowX: "auto" }}>
      <Box component="table" sx={{ width: "100%", borderCollapse: "collapse", typography: "body2", color: "text.primary" }}>
        <thead>
          <tr>
            {head.map((cell) => (
              <Box component="th" key={cell} scope="col" sx={{ ...cellSx, fontWeight: 600, borderBottom: 2, borderColor: "text.primary" }}>
                {cell}
              </Box>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, i) => (
                <Box component={i === 0 ? "th" : "td"} scope={i === 0 ? "row" : undefined} key={i} sx={{ ...cellSx, fontWeight: i === 0 ? 600 : 400, whiteSpace: i === 0 ? "normal" : "nowrap" }}>
                  <InlineText text={cell} />
                </Box>
              ))}
            </tr>
          ))}
        </tbody>
      </Box>
    </Box>
  );
}

// Charts are drawn on white, so they sit on a white tile in both colour modes.
// Clicking opens the full-size image (small chart text is hard to read on phones).
function Figure({ src, alt, width, height }) {
  return (
    <Box component="figure" sx={{ m: 0, my: 1, p: { xs: 1, sm: 2 }, backgroundColor: "common.white", border: 1, borderColor: "divider", borderRadius: CARD_RADIUS, overflow: "hidden" }}>
      <Box component="a" href={`/media/${src}`} target="_blank" rel="noopener" title="Open full size" sx={{ display: "block", cursor: "zoom-in", "&:focus-visible": { outline: 2, outlineColor: "secondary.main" } }}>
        <Image
          src={`/media/${src}`}
          alt={alt}
          width={width}
          height={height}
          sizes="(min-width: 832px) 768px, 100vw"
          style={{ display: "block", width: "100%", height: "auto" }}
        />
      </Box>
    </Box>
  );
}

export function Block({ block }) {
  if (typeof block === "string") {
    return <Typography variant="body1" color="text.primary"><InlineText text={block} /></Typography>;
  }
  switch (block.type) {
    case "note":
      return <Typography variant="body2" color="text.grey"><InlineText text={block.text} /></Typography>;
    case "list":
      return <List items={block.items} ordered={block.ordered} />;
    case "table":
      return <Table head={block.head} rows={block.rows} />;
    case "figure":
      return <Figure {...block} />;
    default:
      return null;
  }
}
