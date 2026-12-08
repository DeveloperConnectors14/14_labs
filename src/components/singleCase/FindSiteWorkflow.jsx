import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Box, Button, Typography } from "@mui/material";
import styles from "./FindSiteWorkflow.module.css";

const STEP_PROGRESS = [0.08, 0.24, 0.4, 0.56, 0.72, 0.9];
const PATH_D = "M30 40 C 260 60, 300 150, 180 230 S 40 330, 200 410 S 440 510, 300 580 S 90 650, 240 730";
const VIEWBOX_WIDTH = 480;
const VIEWBOX_HEIGHT = 760;
const STEP_DURATION = 1100;
const PROBLEM_ICONS = {
  scatter: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="5" cy="6" r="2" fill="currentColor" />
      <circle cx="18.5" cy="4.5" r="2" fill="currentColor" />
      <circle cx="11" cy="11.5" r="2" fill="currentColor" />
      <circle cx="5.5" cy="18" r="2" fill="currentColor" />
      <circle cx="19" cy="17" r="2" fill="currentColor" />
    </svg>
  ),
  check: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12.5 2.6 2.6L16 9.6" />
    </svg>
  ),
  sheet: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
      <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
      <path d="M3.5 9.5h17M3.5 14.5h17M9.5 4.5v15" />
    </svg>
  ),
  calendar: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3.5" y="5" width="17" height="16" rx="2" />
      <path d="M7.5 3v4M16.5 3v4M3.5 9h17" />
    </svg>
  ),
};

function ApproachScroll({ how, solution }) {
  const trackRef = useRef(null);
  const pathRef = useRef(null);
  const pathLengthRef = useRef(0);
  const progressRef = useRef(0);
  const stepRef = useRef(-1);
  const busyRef = useRef(false);
  const animationRef = useRef(0);
  const snapRef = useRef(false);
  const snapTimeoutRef = useRef(null);
  const touchRef = useRef(null);
  const mobileStepRefs = useRef([]);
  const [progress, setProgress] = useState(0);
  const [pathLength, setPathLength] = useState(0);
  const [pathPoints, setPathPoints] = useState([]);
  const [tip, setTip] = useState(null);
  const [mobileActiveStep, setMobileActiveStep] = useState(0);
  const [selectedStep, setSelectedStep] = useState(null);
  const lastStep = how.length - 1;
  const reached = STEP_PROGRESS.filter((point) => progress >= point - 0.0005).length;
  const activeIndex = selectedStep ?? reached - 1;
  const activeStep = activeIndex >= 0 ? how[activeIndex] : null;

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return undefined;

    const length = path.getTotalLength();
    pathLengthRef.current = length;
    setPathLength(length);
    setPathPoints(STEP_PROGRESS.map((point) => path.getPointAtLength(length * point)));
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleStep = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];

        if (visibleStep) {
          const reachedStep = Number(visibleStep.target.getAttribute("data-step-index"));
          setMobileActiveStep((currentStep) => Math.max(currentStep, reachedStep));
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0.1 },
    );

    const showCompleteTimelineBelow = () => {
      const lastMobileStep = mobileStepRefs.current[how.length - 1];
      if (lastMobileStep && lastMobileStep.getBoundingClientRect().bottom <= 0) {
        setMobileActiveStep(how.length - 1);
      }
    };

    mobileStepRefs.current.forEach((step) => {
      if (step) observer.observe(step);
    });
    window.addEventListener("scroll", showCompleteTimelineBelow, { passive: true });
    showCompleteTimelineBelow();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", showCompleteTimelineBelow);
    };
  }, [how.length]);

  useEffect(() => {
    const desktop = () => window.innerWidth >= 900;

    const draw = (value) => {
      progressRef.current = value;
      setProgress(value);
      if (pathRef.current && pathLengthRef.current) {
        setTip(pathRef.current.getPointAtLength(pathLengthRef.current * value));
      }
    };

    const tweenTo = (target) => {
      cancelAnimationFrame(animationRef.current);
      const from = progressRef.current;
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const duration = reduceMotion ? 0 : STEP_DURATION;
      const startedAt = performance.now();
      busyRef.current = true;

      const frame = (now) => {
        const position = duration ? Math.min(1, (now - startedAt) / duration) : 1;
        const eased = position < 0.5
          ? 4 * position * position * position
          : 1 - Math.pow(-2 * position + 2, 3) / 2;
        draw(from + (target - from) * eased);

        if (position < 1) {
          animationRef.current = requestAnimationFrame(frame);
        } else {
          busyRef.current = false;
        }
      };

      animationRef.current = requestAnimationFrame(frame);
    };

    const completeImmediately = () => {
      cancelAnimationFrame(animationRef.current);
      busyRef.current = false;
      stepRef.current = lastStep;
      draw(STEP_PROGRESS[lastStep]);
    };

    const advance = () => {
      if (busyRef.current || stepRef.current >= lastStep) return;
      stepRef.current += 1;
      tweenTo(STEP_PROGRESS[stepRef.current]);
    };

    const isPinned = () => {
      const track = trackRef.current;
      return !!track && Math.abs(track.getBoundingClientRect().top) < 2;
    };

    const snapToPin = () => {
      const track = trackRef.current;
      if (!track) return;

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      snapRef.current = true;
      window.scrollTo({
        top: window.scrollY + track.getBoundingClientRect().top,
        behavior: reduceMotion ? "auto" : "smooth",
      });
      window.clearTimeout(snapTimeoutRef.current);
      snapTimeoutRef.current = window.setTimeout(() => {
        snapRef.current = false;
      }, reduceMotion ? 0 : 900);
    };

    const onWheel = (event) => {
      if (!desktop() || !event.deltaY) return;
      const track = trackRef.current;
      if (!track) return;
      if (snapRef.current) {
        event.preventDefault();
        return;
      }

      const rect = track.getBoundingClientRect();
      const top = rect.top;
      const down = event.deltaY > 0;

      if (Math.abs(top) < 2) {
        if (down) {
          if (busyRef.current || stepRef.current < lastStep) {
            event.preventDefault();
            if (!busyRef.current) advance();
          }
        }
        return;
      }

      if (down && top > 0 && top < window.innerHeight && stepRef.current < lastStep) {
        event.preventDefault();
        snapToPin();
      }
    };

    const onKeyDown = (event) => {
      if (!desktop() || !isPinned()) return;
      if (event.target instanceof Element && event.target.closest("input, textarea, select, button, a, [contenteditable='true']")) return;

      const down = event.key === "ArrowDown" || event.key === "PageDown";
      if (!down) return;
      if (busyRef.current) {
        event.preventDefault();
        return;
      }
      if (down && stepRef.current < lastStep) {
        event.preventDefault();
        advance();
      }
    };

    const onTouchStart = (event) => {
      touchRef.current = event.touches.length === 1 ? event.touches[0].clientY : null;
    };

    const onTouchMove = (event) => {
      if (!desktop() || touchRef.current == null || !isPinned() || event.touches.length !== 1) return;
      const down = touchRef.current - event.touches[0].clientY > 0;
      if (down && (busyRef.current || stepRef.current < lastStep)) {
        event.preventDefault();
      }
    };

    const onTouchEnd = (event) => {
      if (!desktop() || touchRef.current == null) return;
      const endY = event.changedTouches[0] ? event.changedTouches[0].clientY : touchRef.current;
      const distance = touchRef.current - endY;
      touchRef.current = null;
      if (Math.abs(distance) < 40) return;
      if (!isPinned() || distance < 0) return;
      if (busyRef.current) return;
      if (stepRef.current < lastStep) advance();
    };

    const completeIfBelowTrack = () => {
      const track = trackRef.current;
      if (
        desktop() &&
        track &&
        track.getBoundingClientRect().bottom <= 0 &&
        progressRef.current < STEP_PROGRESS[lastStep]
      ) {
        completeImmediately();
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("scroll", completeIfBelowTrack, { passive: true });
    completeIfBelowTrack();

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("scroll", completeIfBelowTrack);
      cancelAnimationFrame(animationRef.current);
      window.clearTimeout(snapTimeoutRef.current);
    };
  }, [lastStep]);

  return (
    <>
      <Box className={styles.mobileApproach}>
        <Typography component="p" className={`${styles.lead} ${styles.mobileApproachLead}`}>{solution}</Typography>
        <Box
          component="ol"
          className={styles.mobileTimeline}
          style={{ "--timeline-progress": (mobileActiveStep + 1) / how.length }}
          aria-label="Workflow steps"
        >
          {how.map((step, index) => (
            <Box
              component="li"
              key={step.title}
              ref={(element) => { mobileStepRefs.current[index] = element; }}
              className={`${styles.mobileStep} ${mobileActiveStep === index ? styles.mobileStepActive : ""}`}
              data-step-index={index}
            >
              <span className={styles.mobileDot} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <Box className={styles.mobileStepContent}>
                <Typography component="span" className={styles.mobileStepLabel}>
                  Step {index + 1} of {how.length}
                </Typography>
                <Typography component="h3" className={styles.mobileStepTitle}>{step.title}</Typography>
                <Typography component="p">{step.text}</Typography>
                <Typography component="p" className={styles.mobileStepDetail}>{step.detail}</Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      <Box component="section" className={styles.scrollTrack} ref={trackRef} aria-label="Scroll-driven workflow">
        <Box className={styles.stageSticky}>
          <Box className={styles.stageSide}>
            {activeStep ? (
              <Box component="article" key={activeIndex} className={`${styles.approachCard} ${styles.cardReveal}`} aria-live="polite">
                <Typography component="span" className={styles.approachStepLabel}>
                  Step {activeIndex + 1} of {how.length}
                </Typography>
                <Typography component="h3" className={styles.approachStepTitle}>{activeStep.title}</Typography>
                <Typography component="p" className={styles.approachStepSummary}>{activeStep.text}</Typography>
                <Typography component="p" className={styles.approachStepDetail}>{activeStep.detail}</Typography>
              </Box>
            ) : (
              <Box key="intro" className={`${styles.approachIntro} ${styles.cardReveal}`}>
                <Typography component="p" className={styles.approachStepSummary}>{solution}</Typography>
                <Typography component="p" className={styles.approachStepDetail}>Scroll to start. Each stage appears here as the path reaches it.</Typography>
              </Box>
            )}
            <Box className={styles.stepRail} aria-hidden="true">
              {how.map((step, index) => (
                <span key={step.title} data-on={index < reached} />
              ))}
            </Box>
          </Box>

          <Box className={styles.pathBox}>
            <svg aria-hidden="true" viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`} preserveAspectRatio="xMidYMid meet">
              <path d={PATH_D} className={styles.pathBase} />
              <path
                ref={pathRef}
                d={PATH_D}
                className={styles.pathDraw}
                strokeDasharray={pathLength || undefined}
                strokeDashoffset={pathLength ? pathLength * (1 - progress) : undefined}
              />
            </svg>
            {tip && progress < 1 && (
              <span
                className={styles.pathTip}
                aria-hidden="true"
                style={{ left: `${(tip.x / VIEWBOX_WIDTH) * 100}%`, top: `${(tip.y / VIEWBOX_HEIGHT) * 100}%` }}
              />
            )}
            {pathPoints.map((point, index) => (
              <span
                key={how[index].title}
                className={styles.pathPoint}
                data-on={index < reached}
                data-step-index={index}
                style={{ left: `${(point.x / VIEWBOX_WIDTH) * 100}%`, top: `${(point.y / VIEWBOX_HEIGHT) * 100}%` }}
              >
                <span className={styles.pathRing} aria-hidden="true">{index + 1}</span>
                <button
                  type="button"
                  className={styles.pathTag}
                  aria-label={`Show ${how[index].title} step details`}
                  aria-pressed={selectedStep === index}
                  disabled={index >= reached}
                  onClick={() => setSelectedStep(index)}
                >
                  {how[index].title}
                </button>
              </span>
            ))}
          </Box>
        </Box>
      </Box>
    </>
  );
}

function FindSiteWorkflow({ data }) {
  const { example, overview, problem, solution, how, architecture, security, results, audience, setup, faq, cta, notes } = data;
  const { low, high } = problem.dailyHours;

  return (
    <Box
      component="main"
      className={styles.page}
      sx={(theme) => ({
        "--page-bg": "color-mix(in srgb, var(--mui-palette-background-default) 96%, black)",
        ...theme.applyStyles("dark", { "--page-bg": theme.vars.palette.background.default }),
      })}
    >
      <Box component="header" className={styles.hero}>
        <Box className={styles.wrap}>
          <Box className={styles.heroGrid}>
            <Box>
              <Typography component="h1" className={styles.heroTitle}>
                Find Site Workflow
              </Typography>
              <Typography component="p" className={styles.deck}>
                Smarter site selection, delivered fast.
              </Typography>
              <Box className={styles.heroActions}>
                <Button component={Link} href={cta.href} className={styles.primaryButton}>
                  {cta.button}
                </Button>
                <a className={styles.heroLink} href="#solution">See how it works</a>
              </Box>
            </Box>

            <Box
              component="section"
              className={styles.example}
              aria-label="Illustrative example output"
              sx={(theme) => ({
                backgroundColor: "background.paper",
                ...theme.applyStyles("dark", { backgroundColor: "#143248" }),
              })}
            >
              <Box className={styles.exampleHeader}>
                <Typography component="h2">{example.title}</Typography>
                <Typography component="span">{example.summary}</Typography>
              </Box>
              <Typography component="p" className={styles.exampleNote}>{notes.example}</Typography>
              <Box component="ul" className={styles.exampleRows}>
                {example.rows.map((row) => (
                  <Box component="li" key={row.site}>
                    <span className={styles.site}>
                      {row.site}
                      <small>{row.type} · {row.size}</small>
                    </span>
                    <span className={styles.scoreBar} aria-hidden="true">
                      <i style={{ width: `${row.score}%` }} />
                    </span>
                    <span className={styles.score}>{row.score}</span>
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>

      <Box className={styles.marquee} aria-hidden="true">
        <Box className={styles.marqueeTrack}>
          {[...how, ...how, ...how].map((step, index) => <span key={`${step.title}-${index}`}>{step.title}</span>)}
        </Box>
      </Box>

      <Box className={styles.wrap}>
        <Box component="section" className={`${styles.section} ${styles.overview}`} aria-label="Overview">
          <Typography component="p" className={styles.lead}>{overview.text}</Typography>
          <Box className={styles.stack}>
            <Typography component="strong">Built with</Typography>
            <Typography component="p">{overview.stack}</Typography>
          </Box>
        </Box>
      </Box>

      <Box className={styles.wrap}>
        <Box component="section" className={styles.section} id="problem">
          <Box className={styles.problemContent}>
            <Typography component="h2" className={styles.sectionTitle}>The problem</Typography>
            <Box className={styles.scale}>
              <Box className={styles.scaleHead}>
                <Typography component="p" className={styles.scaleLabel}>{problem.dailyHours.label}</Typography>
                <Typography component="p" className={styles.scaleBig}>{low}–{high} <small>hours a day</small></Typography>
              </Box>
              <Box className={styles.scaleTrack} role="img" aria-label={`${low} to ${high} hours a day spent searching manually`}>
                <span className={styles.scaleFill} style={{ width: `${(low / 8) * 100}%` }} />
                <span className={styles.scaleRange} style={{ left: `${(low / 8) * 100}%`, width: `${((high - low) / 8) * 100}%` }} />
              </Box>
              <Box className={styles.scaleTicks} aria-hidden="true">
                {[0, 2, 4, 6, 8].map((tick) => <span key={tick} style={{ left: `${(tick / 8) * 100}%` }}>{tick}h</span>)}
              </Box>
              <Typography component="p" className={styles.disclaimer}>{notes.claims}</Typography>
            </Box>
            <Box component="ul" className={styles.findings}>
              {problem.points.map((point, index) => (
                <Box component="li" key={point.title}>
                  <details open={index === 0}>
                    <summary>
                      <span className={styles.findingNumber}>{String(index + 1).padStart(2, "0")}</span>
                      <span className={styles.findingTitle}>{point.title}</span>
                      <span className={styles.findingIcon} aria-hidden="true">{PROBLEM_ICONS[point.icon]}</span>
                      <span className={styles.plus} aria-hidden="true">+</span>
                    </summary>
                    <Typography component="p">{point.detail}</Typography>
                  </details>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>

        <Box component="section" className={styles.section} id="solution">
          <Typography component="h2" className={styles.sectionTitle}>Our approach</Typography>
          <ApproachScroll how={how} solution={solution} />
        </Box>

        <Box component="section" className={styles.section} id="architecture">
          <Typography component="h2" className={styles.sectionTitle}>System architecture</Typography>
          <Box component="figure" className={styles.architecture}>
            <Box
              className={styles.architectureFlow}
              sx={(theme) => ({
                backgroundColor: "background.paper",
                ...theme.applyStyles("dark", {
                  backgroundColor: "#fff",
                  borderColor: "#D1D5DB",
                }),
              })}
            >
              <Image
                src="/media/cases/find-site-workflow-architecture.webp"
                alt="Illustrative AI-assisted site-search workflow from a request and data sources through research, validation and location enrichment to an Excel report"
                fill
                sizes="(min-width: 1280px) 1152px, 90vw"
                style={{ objectFit: "contain", padding: "clamp(8px, 1.5vw, 20px)" }}
              />
            </Box>
            <Typography component="figcaption" className={styles.caption}>
              <Box component="strong">Illustrative workflow:</Box> {architecture.caption}
            </Typography>
          </Box>
        </Box>

        <Box component="section" className={styles.section} id="security">
          <Typography component="h2" className={styles.sectionTitle}>Security checklist</Typography>
          <Typography component="p" className={styles.disclaimer}>{notes.security}</Typography>
          <Box component="ul" className={styles.security}>
            {security.map((item, index) => (
              <Box component="li" key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <Typography component="p">{item}</Typography>
              </Box>
            ))}
          </Box>
        </Box>

        <Box component="section" className={styles.section} id="results">
          <Typography component="h2" className={styles.sectionTitle}>Illustrative workflow outcomes</Typography>
          <Typography
            component="p"
            className={`${styles.disclaimer} ${styles.resultsDisclaimer}`}
            sx={{ px: 2 }}
          >
            {notes.results}
          </Typography>
          <Box
            className={styles.results}
            sx={(theme) => ({
              backgroundColor: "background.paper",
              borderRadius: 2,
              p: 2,
              ...theme.applyStyles("dark", {
                backgroundColor: "#143248",
              }),
            })}
          >
            <Box className={styles.resultsHeader} aria-hidden="true">
              <span>Measure</span><span>Before</span><span /><span>After</span>
            </Box>
            {results.map((result) => (
              <Box className={styles.resultRow} key={result.metric}>
                <Typography component="p" className={styles.resultName}>{result.metric}</Typography>
                <Typography component="p" className={styles.resultBefore}>{result.before}</Typography>
                <span className={styles.resultArrow} aria-hidden="true">→</span>
                <Typography component="p" className={styles.resultAfter}>{result.after}</Typography>
              </Box>
            ))}
          </Box>
        </Box>

        <Box component="section" className={styles.section} id="audience">
          <Typography component="h2" className={styles.sectionTitle}>Who it’s for</Typography>
          <Box className={styles.audiences}>
            {audience.map((group, index) => (
              <Box component="article" className={styles.audience} key={group.category}>
                <span className={styles.audienceNumber} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <Typography component="h3">{group.category}</Typography>
                <Typography component="p" className={styles.audienceLabel}>Fit signals</Typography>
                <Box component="ol">
                  {group.signals.map((signal, signalIndex) => (
                    <Box component="li" key={signal}>
                      <span>{String(signalIndex + 1).padStart(2, "0")}</span>{signal}
                    </Box>
                  ))}
                </Box>
                <Box className={styles.trigger}>
                  <Typography component="p" className={styles.audienceLabel}>Buying trigger</Typography>
                  <Typography component="p">{group.trigger}</Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      <Box component="section" className={styles.connect}>
        <Box className={styles.wrap}>
          <Typography component="p" className={styles.eyebrow}>Connect to your stack</Typography>
          <Typography component="h2" className={styles.sectionTitle}>{setup.title}</Typography>
          <Typography component="p" className={styles.connectIntro}>{setup.intro}</Typography>
          <Typography component="p" className={styles.disclaimer}>{notes.setup}</Typography>
          <Box component="ol" className={styles.weeks}>
            {setup.weeks.map((week) => (
              <Box component="li" key={week.week}>
                <Typography component="p" className={styles.week}>{week.week}</Typography>
                <Typography component="p" className={styles.weekWork}>{week.work}</Typography>
                <Typography component="p" className={styles.weekOutput}>{week.output}</Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      <Box className={styles.wrap}>
        <Box component="section" className={styles.section} id="faq">
          <Typography component="h2" className={styles.sectionTitle}>Questions</Typography>
          <Box className={styles.faq}>
            {faq.map((item, index) => (
              <Box component="details" className={styles.faqItem} key={item.q} open={index === 0}>
                <Box component="summary">
                  <Typography component="span" className={styles.faqQuestion}>{item.q}</Typography>
                  <span aria-hidden="true">+</span>
                </Box>
                <Typography component="p">{item.a}</Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default FindSiteWorkflow;
