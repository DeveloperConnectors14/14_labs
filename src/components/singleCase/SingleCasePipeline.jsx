"use client";

import { useState } from "react";
import { Box, Typography, Paper } from "@mui/material";
import Xarrow, { Xwrapper } from "react-xarrows";
import { SECTION_PX, SECTION_PY, TILE_RADIUS, NAV_SCROLL_MARGIN, FONT_MONO } from "@/theme/tokens";
import { SectionTitle } from "@/components/general/ArticleParts";


const Node = ({
    id,
    label,
    color = "#377BBB",
    desc,
    selected,
    onSelect,
    selectableWithoutDescription,
    uniformSize,
    arrowsBehindNodes,
}) => {
    const interactive = Boolean(desc) || selectableWithoutDescription;
    const nodeWidth = 180;

    return (
        <Paper
            id={id}
            component={interactive ? "button" : "div"}
            type={interactive ? "button" : undefined}
            onClick={interactive ? () => onSelect(id) : undefined}
            aria-pressed={interactive ? selected : undefined}
            aria-label={uniformSize ? label : undefined}
            elevation={0}
            sx={(theme) => ({
                borderRadius: TILE_RADIUS,
                border: selected ? `1px solid ${color}` : "1px dashed #D9D9D9",
                ...theme.applyStyles("dark", { borderColor: selected ? color : theme.vars.palette.divider }),
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: uniformSize ? 0.5 : 0.75,
                px: uniformSize ? { xs: 1.25, md: 1 } : { xs: 0.5, sm: 0.5, md: 2 },
                py: uniformSize ? 1 : { xs: 0.5, sm: 1, md: 1.5 },
                width: uniformSize ? nodeWidth : undefined,
                minWidth: uniformSize ? nodeWidth : { xs: 150, sm: 200, md: 240 },
                height: uniformSize ? { xs: 50, md: 64 } : undefined,
                boxSizing: "border-box",
                justifyContent: "center",
                backgroundColor: "background.paper",
                fontFamily: FONT_MONO,
                font: "inherit",
                color: "inherit",
                cursor: interactive ? "pointer" : "default",
                transition: "border-color 0.2s",
                ...(arrowsBehindNodes && { position: "relative", zIndex: 1 }),
                ...(interactive && { "&:hover": { borderColor: color } }),
            })}
        >
            <Box
                sx={{
                    width: uniformSize ? 5 : 9,
                    height: uniformSize ? 5 : 9,
                    borderRadius: "50%",
                    backgroundColor: color,
                }}
            />
            <Typography
                variant="body2"
                aria-hidden={uniformSize || undefined}
                sx={uniformSize
                    ? {
                        fontFamily: FONT_MONO,
                        fontSize: 12,
                        fontWeight: 500,
                        lineHeight: 1.25,
                        flex: 1,
                        minWidth: 0,
                        textAlign: "center",
                        whiteSpace: "normal",
                        letterSpacing: "0.04em",
                        wordSpacing: "0.35em",
                    }
                    : { py: 1 }}
            >
                {uniformSize ? (
                    <>
                        <Box component="span" sx={{ display: { xs: "inline", md: "none" } }}>
                            {label.split(" ").map((word) => <Box key={word} component="span" sx={{ display: "block" }}>{word}</Box>)}
                        </Box>
                        <Box component="span" sx={{ display: { xs: "none", md: "inline" } }}>
                            {label.toUpperCase().split(" ").map((word) => <Box key={word} component="span" sx={{ display: "block" }}>{word}</Box>)}
                        </Box>
                    </>
                ) : label}
            </Typography>
        </Paper>
    );
};

const Arrow = ({ start, end, behindNodes }) => {
    return (
        <Xarrow
            start={start}
            end={end}
            showHead={false}
            strokeWidth={1}
            color="#9B9B9B"
            path="grid"
            {...(behindNodes ? { zIndex: 0 } : {})}
        />
    );
};

const PipelineInfoBox = ({ label, desc, sx }) => (
    <Box
        aria-live="polite"
        sx={{
            maxWidth: 800,
            mx: "auto",
            p: { xs: 2, md: 3 },
            borderRadius: TILE_RADIUS,
            border: "1px solid",
            borderColor: "divider",
            textAlign: "center",
            ...sx,
        }}
    >
        <Typography variant="caption" sx={{ display: "block", color: "text.grey", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: FONT_MONO }}>
            {label}
        </Typography>
        <Typography variant="body1" color="text.primary" sx={{ mt: 1 }}>
            {desc}
        </Typography>
    </Box>
);

function SingleCasePipeline({ casePipeline }) {
    const nodeMap = Object.fromEntries(
        casePipeline.nodes.map((node) => [node.id, node])
    );
    const [selectedId, setSelectedId] = useState(
        casePipeline.defaultNode ?? casePipeline.nodes[0]?.id ?? null
    );
    const selected = selectedId ? nodeMap[selectedId] : null;
    const description = casePipeline.outputDescription ?? (
        selected?.desc ? { label: selected.label, desc: selected.desc } : null
    );

    return (
        // `id` is the target of the "See the architecture" button on article-style case studies.
        <Box id="architecture" sx={{ px: SECTION_PX, pt: 0, pb: SECTION_PY, scrollMarginTop: NAV_SCROLL_MARGIN }}>
            <Box sx={{ maxWidth: 800, mx: "auto" }}>
                {casePipeline.sectionHeading && <SectionTitle sx={{ mt: 0 }}>{casePipeline.sectionHeading}</SectionTitle>}
                <Box sx={{ textAlign: "center", mb: { xs: 4, md: 5 } }}>
                    {casePipeline.label && (
                        <Typography variant="caption" sx={{ display: "block", color: "text.grey", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                            {casePipeline.label}
                        </Typography>
                    )}
                    <Typography
                        variant={casePipeline.sectionHeading ? "h5" : "h4"}
                        component={casePipeline.sectionHeading ? "h3" : "h2"}
                        sx={{ color: "text.primary", mt: casePipeline.label ? 1.5 : 0, textWrap: "balance" }}
                    >
                        {casePipeline.title || "Intelligent pipeline architecture"}
                    </Typography>
                    {casePipeline.text && (
                        <Typography variant="body1" sx={{ mt: 1.5 }} color="text.grey">
                            {casePipeline.text}
                        </Typography>
                    )}
                </Box>
            </Box>

            {casePipeline.requestDescription && (
                <PipelineInfoBox
                    {...casePipeline.requestDescription}
                    sx={{ mb: { xs: 4, md: 5 } }}
                />
            )}

            <Box sx={{ overflowX: "auto", WebkitOverflowScrolling: "touch" }}>
                <Xwrapper>
                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: casePipeline.horizontalFlow ? { xs: "column", md: "row" } : "column",
                            alignItems: "center",
                            justifyContent: casePipeline.horizontalFlow ? "center" : undefined,
                            gap: casePipeline.horizontalFlow
                                ? casePipeline.uniformNodeSize ? { xs: 1.5, md: 0.75 } : { xs: 2, md: 1.5 }
                                : 2,
                            position: "relative",
                            isolation: casePipeline.arrowsBehindNodes ? "isolate" : undefined,
                            width: casePipeline.horizontalFlow ? "max-content" : undefined,
                            minWidth: "fit-content",
                            mx: casePipeline.horizontalFlow ? "auto" : undefined,
                            px: 1,
                        }}
                    >
                        {casePipeline.layout.map((row, i) => (
                            <Box
                                key={i}
                                sx={{
                                    display: "flex",
                                    flexDirection: row.length > 2 ? { xs: "column", md: "row" } : "row",
                                    alignItems: "center",
                                    gap: casePipeline.uniformNodeSize ? { xs: 1, md: 1.25 } : { xs: 1.5, md: 2 },
                                }}
                            >
                                {row.map((nodeId) => {
                                    const node = nodeMap[nodeId];
                                    if (!node) return null;

                                    return (
                                        <Node
                                            key={nodeId}
                                            {...node}
                                            selected={nodeId === selectedId}
                                            onSelect={setSelectedId}
                                            selectableWithoutDescription={casePipeline.selectableWithoutDescription}
                                            uniformSize={casePipeline.uniformNodeSize}
                                            arrowsBehindNodes={casePipeline.arrowsBehindNodes}
                                        />
                                    );
                                })}
                            </Box>
                        ))}

                        {casePipeline.edges.map(([start, end], i) => (
                            <Arrow key={i} start={start} end={end} behindNodes={casePipeline.arrowsBehindNodes} />
                        ))}
                    </Box>
                </Xwrapper>
            </Box>

            {description?.desc && (
                <PipelineInfoBox
                    {...description}
                    sx={{ mt: { xs: 4, md: 5 } }}
                />
            )}
            {casePipeline.caption && (
                <Typography
                    component="p"
                    variant="caption"
                    sx={{
                        maxWidth: "100%",
                        mx: "auto",
                        mt: 2,
                        color: "text.grey",
                        textAlign: "center",
                        whiteSpace: { xs: "normal", md: "nowrap" },
                    }}
                >
                    <Box component="strong">Illustrative workflow:</Box> {casePipeline.caption}
                </Typography>
            )}
        </Box>
    );
}

export default SingleCasePipeline;
