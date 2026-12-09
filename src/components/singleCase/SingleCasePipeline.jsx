"use client";

import { useState } from "react";
import { Box, Typography, Paper } from "@mui/material";
import Xarrow, { Xwrapper } from "react-xarrows";
import { SECTION_PX, SECTION_PY, TILE_RADIUS, NAV_SCROLL_MARGIN, FONT_MONO } from "@/theme/tokens";


const Node = ({ id, label, color = "#377BBB", selected, onSelect }) => {
    return (
        <Paper
            id={id}
            component="button"
            type="button"
            onClick={() => onSelect(id)}
            aria-pressed={selected}
            elevation={0}
            sx={(theme) => ({
                px: { xs: 0.5, sm: 0.5, md: 2 },
                py: { xs: 0.5, sm: 1, md: 1.5 },
                borderRadius: TILE_RADIUS,
                border: selected ? `1px solid ${color}` : "1px dashed #D9D9D9",
                ...theme.applyStyles("dark", { borderColor: selected ? color : theme.vars.palette.divider }),
                display: "flex",
                alignItems: "center",
                gap: 1,
                minWidth: { xs: 150, sm: 200, md: 240 },
                justifyContent: "center",
                backgroundColor: "background.paper",
                fontFamily: FONT_MONO,
                font: "inherit",
                color: "inherit",
                cursor: "pointer",
                transition: "border-color 0.2s",
                "&:hover": { borderColor: color },
            })}
        >
            <Box
                sx={{
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    backgroundColor: color,
                }}
            />
            <Typography variant="body2" sx={{ py: 1 }}>
                {label}
            </Typography>
        </Paper>
    );
};

const Arrow = ({ start, end }) => {
    return (
        <Xarrow
            start={start}
            end={end}
            showHead={false}
            strokeWidth={1}
            color="#9B9B9B"
            path="grid"
        />
    );
};

function SingleCasePipeline({ casePipeline }) {
    const nodeMap = Object.fromEntries(
        casePipeline.nodes.map((node) => [node.id, node])
    );
    const [selectedId, setSelectedId] = useState(
        casePipeline.defaultNode ?? casePipeline.nodes[0]?.id ?? null
    );
    const selected = selectedId ? nodeMap[selectedId] : null;

    return (
        // `id` is the target of the "See the architecture" button on article-style case studies.
        <Box id="architecture" sx={{ px: SECTION_PX, py: SECTION_PY, scrollMarginTop: NAV_SCROLL_MARGIN }}>
            {/* Centred header in the article's reading column, kicker styled like the page's meta line. */}
            <Box sx={{ maxWidth: 800, mx: "auto", textAlign: "center", mb: { xs: 4, md: 5 } }}>
                <Typography variant="caption" sx={{ display: "block", color: "text.grey", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                    {casePipeline.label || "Architecture"}
                </Typography>
                <Typography variant="h4" component="h2" sx={{ color: "text.primary", mt: 1.5, textWrap: "balance" }}>
                    {casePipeline.title || "Intelligent pipeline architecture"}
                </Typography>
                {casePipeline.text && (
                    <Typography variant="body1" sx={{ mt: 1.5 }} color="text.grey">
                        {casePipeline.text}
                    </Typography>
                )}
            </Box>

            <Box sx={{ overflowX: "auto", WebkitOverflowScrolling: "touch" }}>
                <Xwrapper>
                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            gap: 3,
                            position: "relative",
                            minWidth: "fit-content",
                            px: 1,
                        }}
                    >
                        {casePipeline.layout.map((row, i) => (
                            <Box key={i} sx={{ display: "flex", gap: 6 }}>
                                {row.map((nodeId) => {
                                    const node = nodeMap[nodeId];
                                    if (!node) return null;

                                    return (
                                        <Node
                                            key={nodeId}
                                            {...node}
                                            selected={nodeId === selectedId}
                                            onSelect={setSelectedId}
                                        />
                                    );
                                })}
                            </Box>
                        ))}

                        {casePipeline.edges.map(([start, end], i) => (
                            <Arrow key={i} start={start} end={end} />
                        ))}
                    </Box>
                </Xwrapper>
            </Box>

            {/* The selected node's role, promised by the "click on any…" hint above. */}
            {selected?.desc && (
                <Box
                    aria-live="polite"
                    sx={{
                        maxWidth: 800,
                        mx: "auto",
                        mt: { xs: 4, md: 5 },
                        p: { xs: 2, md: 3 },
                        borderRadius: TILE_RADIUS,
                        border: "1px solid",
                        borderColor: "divider",
                        textAlign: "center",
                    }}
                >
                    <Typography variant="caption" sx={{ display: "block", color: "text.grey", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: FONT_MONO }}>
                        {selected.label}
                    </Typography>
                    <Typography variant="body1" color="text.primary" sx={{ mt: 1 }}>
                        {selected.desc}
                    </Typography>
                </Box>
            )}
        </Box>
    );
}

export default SingleCasePipeline;
