import { useMemo, useRef, useState } from "react";
import Reveal from "./Reveal";
import { MATH_QUIZ } from "../data/content";
import {
  INK,
  INK_CARD,
  INK_BORDER,
  PAPER,
  PAPER_BORDER,
  BRICK,
  BRICK_DARK,
  GOLD,
  CHALK,
  MUTED_DARK,
  MUTED_LIGHT,
  DISPLAY_FONT,
  BODY_FONT,
  MONO_FONT,
} from "../theme";

const FUNCTIONS = {
  quadratic: {
    id: "quadratic",
    label: "x²",
    formula: "f(x) = x²",
    derivative: "f'(x) = 2x",
    fn: (x) => x * x * 0.45,
    df: (x) => 0.9 * x,
    exactLabel: (x) => (2 * x).toFixed(2),
    exactVal: (x) => (x * x).toFixed(2),
    domain: [-3.2, 3.2],
    yRange: [-1.2, 5.2],
    note: "Notice how the slope doubles as x grows — a classic parabola!",
  },
  sine: {
    id: "sine",
    label: "sin(x)",
    formula: "f(x) = sin(x)",
    derivative: "f'(x) = cos(x)",
    fn: (x) => Math.sin(x) * 2.1,
    df: (x) => Math.cos(x) * 2.1,
    exactLabel: (x) => Math.cos(x).toFixed(2),
    exactVal: (x) => Math.sin(x).toFixed(2),
    domain: [-3.4, 3.4],
    yRange: [-2.8, 2.8],
    note: "Whenever sin(x) hits a peak or valley, its tangent goes completely flat (slope = 0).",
  },
  cubic: {
    id: "cubic",
    label: "¼x³ − x",
    formula: "f(x) = ¼x³ − x",
    derivative: "f'(x) = ¾x² − 1",
    fn: (x) => 0.25 * x * x * x - x,
    df: (x) => 0.75 * x * x - 1,
    exactLabel: (x) => (0.75 * x * x - 1).toFixed(2),
    exactVal: (x) => (0.25 * x * x * x - x).toFixed(2),
    domain: [-2.8, 2.8],
    yRange: [-2.8, 2.8],
    note: "Watch the slope turn negative between the two peaks around x = −1.15 and x = +1.15.",
  },
};

function TangentExplorer() {
  const [fnKey, setFnKey] = useState("quadratic");
  const [x0, setX0] = useState(1.2);
  const [showArea, setShowArea] = useState(true);
  const svgRef = useRef(null);
  const draggingRef = useRef(false);

  const cur = FUNCTIONS[fnKey];
  const [xMin, xMax] = cur.domain;
  const [yMin, yMax] = cur.yRange;

  const W = 540;
  const H = 310;
  const PAD = 34;

  const toSvgX = (x) => PAD + ((x - xMin) / (xMax - xMin)) * (W - PAD * 2);
  const toSvgY = (y) => H - PAD - ((y - yMin) / (yMax - yMin)) * (H - PAD * 2);

  const fromSvgX = (px) => {
    const clamped = Math.max(PAD, Math.min(W - PAD, px));
    return xMin + ((clamped - PAD) / (W - PAD * 2)) * (xMax - xMin);
  };

  const curvePath = useMemo(() => {
    const pts = [];
    const steps = 120;
    for (let i = 0; i <= steps; i++) {
      const x = xMin + (i / steps) * (xMax - xMin);
      const y = cur.fn(x);
      pts.push(`${i === 0 ? "M" : "L"}${toSvgX(x).toFixed(1)},${toSvgY(y).toFixed(1)}`);
    }
    return pts.join(" ");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fnKey]);

  const areaPath = useMemo(() => {
    if (!showArea || Math.abs(x0) < 0.04) return "";
    const start = Math.min(0, x0);
    const end = Math.max(0, x0);
    const steps = 48;
    const pts = [`M${toSvgX(start).toFixed(1)},${toSvgY(0).toFixed(1)}`];
    for (let i = 0; i <= steps; i++) {
      const x = start + (i / steps) * (end - start);
      pts.push(`L${toSvgX(x).toFixed(1)},${toSvgY(cur.fn(x)).toFixed(1)}`);
    }
    pts.push(`L${toSvgX(end).toFixed(1)},${toSvgY(0).toFixed(1)} Z`);
    return pts.join(" ");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fnKey, x0, showArea]);

  // Numerical integral of the displayed mathematical function
  const approxIntegral = useMemo(() => {
    const N = 80;
    const dx = x0 / N;
    let sum = 0;
    const trueFn =
      fnKey === "quadratic"
        ? (x) => x * x
        : fnKey === "sine"
          ? (x) => Math.sin(x)
          : (x) => 0.25 * x * x * x - x;
    for (let i = 0; i < N; i++) {
      const xm = (i + 0.5) * dx;
      sum += trueFn(xm) * dx;
    }
    return sum;
  }, [fnKey, x0]);

  const y0 = cur.fn(x0);
  const slopeSvg = cur.df(x0);
  const realSlope = parseFloat(cur.exactLabel(x0));

  // Tangent line segment endpoints
  const segHalf = 1.15;
  const tx1 = x0 - segHalf;
  const ty1 = y0 - slopeSvg * segHalf;
  const tx2 = x0 + segHalf;
  const ty2 = y0 + slopeSvg * segHalf;

  // Slope triangle (rise/run = +0.7)
  const dxTri = x0 > xMax - 0.9 ? -0.7 : 0.7;
  const triX1 = toSvgX(x0);
  const triY1 = toSvgY(y0);
  const triX2 = toSvgX(x0 + dxTri);
  const triY2 = toSvgY(y0 + slopeSvg * dxTri);

  const moodText =
    Math.abs(realSlope) < 0.08
      ? "Flat right here — a turning point (peak or valley)!"
      : realSlope > 0
        ? "Positive slope — the curve is climbing upward from left to right."
        : "Negative slope — the curve is heading downward from left to right.";

  const updateFromPointer = (clientX) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const viewX = ((clientX - rect.left) / rect.width) * W;
    const nextX = fromSvgX(viewX);
    const bounded = Math.max(xMin + 0.25, Math.min(xMax - 0.25, nextX));
    setX0(Math.round(bounded * 20) / 20);
  };

  return (
    <div className="grid lg:grid-cols-12 gap-7 items-center">
      {/* Interactive SVG Graph */}
      <div className="lg:col-span-7">
        <div
          className="rounded-2xl border overflow-hidden select-none touch-none"
          style={{
            backgroundColor: "#14110D",
            borderColor: INK_BORDER,
            boxShadow: "6px 6px 0px #17140F",
          }}
        >
          {/* Graph toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b" style={{ borderColor: INK_BORDER, backgroundColor: "#1B1712" }}>
            <div className="flex items-center gap-1.5">
              {Object.values(FUNCTIONS).map((f) => {
                const active = f.id === fnKey;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => {
                      setFnKey(f.id);
                      setX0(f.id === "sine" ? 0.6 : 1.1);
                    }}
                    className="px-3 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer"
                    style={{
                      fontFamily: MONO_FONT,
                      backgroundColor: active ? BRICK : "rgba(250,247,239,0.05)",
                      color: active ? CHALK : MUTED_DARK,
                    }}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-3">
              <span
                className="hidden sm:inline text-[11px]"
                style={{ fontFamily: MONO_FONT, color: "rgba(250,247,239,0.52)" }}
              >
                ↔ Drag curve
              </span>
              <label className="inline-flex items-center gap-2 text-xs cursor-pointer" style={{ fontFamily: MONO_FONT, color: MUTED_DARK }}>
                <input
                  type="checkbox"
                  checked={showArea}
                  onChange={(e) => setShowArea(e.target.checked)}
                  className="accent-[#CBA35C] cursor-pointer"
                />
                <span>Show area</span>
              </label>
            </div>
          </div>

          <svg
            ref={svgRef}
            viewBox={`0 0 ${W} ${H}`}
            className="w-full h-auto block cursor-ew-resize"
            onPointerDown={(e) => {
              draggingRef.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              updateFromPointer(e.clientX);
            }}
            onPointerMove={(e) => {
              if (!draggingRef.current) return;
              updateFromPointer(e.clientX);
            }}
            onPointerUp={() => {
              draggingRef.current = false;
            }}
            onPointerCancel={() => {
              draggingRef.current = false;
            }}
            aria-label="Interactive function graph. Drag horizontally to move the tangent line."
          >
            {/* Grid lines */}
            {Array.from({ length: 7 }, (_, i) => Math.ceil(xMin) + i)
              .filter((v) => v >= xMin && v <= xMax)
              .map((gx) => (
                <g key={`gx-${gx}`}>
                  <line
                    x1={toSvgX(gx)}
                    y1={PAD}
                    x2={toSvgX(gx)}
                    y2={H - PAD}
                    stroke={gx === 0 ? "rgba(250,247,239,0.34)" : "rgba(250,247,239,0.07)"}
                    strokeWidth={gx === 0 ? 1.5 : 1}
                  />
                  {gx !== 0 && (
                    <text
                      x={toSvgX(gx)}
                      y={Math.min(H - 12, Math.max(PAD + 14, toSvgY(0) + 15))}
                      textAnchor="middle"
                      fontSize="10"
                      fill="rgba(250,247,239,0.38)"
                      fontFamily={MONO_FONT}
                    >
                      {gx}
                    </text>
                  )}
                </g>
              ))}

            {Array.from({ length: 9 }, (_, i) => Math.ceil(yMin) + i)
              .filter((v) => v >= yMin && v <= yMax)
              .map((gy) => (
                <line
                  key={`gy-${gy}`}
                  x1={PAD}
                  y1={toSvgY(gy)}
                  x2={W - PAD}
                  y2={toSvgY(gy)}
                  stroke={gy === 0 ? "rgba(250,247,239,0.34)" : "rgba(250,247,239,0.07)"}
                  strokeWidth={gy === 0 ? 1.5 : 1}
                />
              ))}

            {/* Shaded definite integral area */}
            {showArea && areaPath && (
              <path d={areaPath} fill={GOLD} fillOpacity="0.18" />
            )}

            {/* Main curve */}
            <path d={curvePath} fill="none" stroke={GOLD} strokeWidth="3" strokeLinecap="round" />

            {/* Drop guide to x-axis */}
            <line
              x1={toSvgX(x0)}
              y1={toSvgY(0)}
              x2={toSvgX(x0)}
              y2={toSvgY(y0)}
              stroke="rgba(203,163,92,0.45)"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />

            {/* Rise / Run slope triangle */}
            <path
              d={`M ${triX1} ${triY1} L ${triX2} ${triY1} L ${triX2} ${triY2}`}
              fill="none"
              stroke="rgba(250,247,239,0.5)"
              strokeWidth="1.3"
              strokeDasharray="3 3"
            />

            {/* Tangent line */}
            <line
              x1={toSvgX(tx1)}
              y1={toSvgY(ty1)}
              x2={toSvgX(tx2)}
              y2={toSvgY(ty2)}
              stroke={BRICK}
              strokeWidth="2.8"
              strokeLinecap="round"
            />

            {/* Draggable point */}
            <circle cx={toSvgX(x0)} cy={toSvgY(y0)} r="13" fill={BRICK} fillOpacity="0.22" />
            <circle cx={toSvgX(x0)} cy={toSvgY(y0)} r="6.5" fill={BRICK} stroke={CHALK} strokeWidth="2" />
          </svg>
        </div>
      </div>

      {/* Live Controls & Readouts */}
      <div className="lg:col-span-5 space-y-5">
        <div
          className="rounded-2xl border p-5 sm:p-6"
          style={{
            backgroundColor: INK,
            borderColor: INK,
            boxShadow: `6px 6px 0px ${BRICK}`,
          }}
        >
          <div className="flex items-baseline justify-between gap-3 pb-3 mb-4 border-b" style={{ borderColor: INK_BORDER }}>
            <span className="text-lg font-bold" style={{ fontFamily: MONO_FONT, color: GOLD }}>
              {cur.formula}
            </span>
            <span className="text-xs" style={{ fontFamily: MONO_FONT, color: "#F29C92" }}>
              {cur.derivative}
            </span>
          </div>

          <div className="mb-5">
            <div className="flex items-center justify-between text-xs mb-2" style={{ fontFamily: MONO_FONT, color: CHALK }}>
              <label htmlFor="tangent-x-slider">Slide x₀ along the curve</label>
              <span style={{ color: GOLD }}>x₀ = {x0.toFixed(2)}</span>
            </div>
            <input
              id="tangent-x-slider"
              type="range"
              className="math-slider"
              min={(xMin + 0.25).toFixed(2)}
              max={(xMax - 0.25).toFixed(2)}
              step="0.05"
              value={x0}
              onChange={(e) => setX0(parseFloat(e.target.value))}
            />
          </div>

          {/* Numeric telemetry grid */}
          <div className="grid grid-cols-3 gap-2.5 mb-4">
            <div className="rounded-lg p-3 border" style={{ backgroundColor: INK_CARD, borderColor: INK_BORDER }}>
              <p className="text-[10px] uppercase" style={{ fontFamily: MONO_FONT, color: MUTED_DARK }}>
                Value f(x₀)
              </p>
              <p className="text-base sm:text-lg font-bold mt-0.5" style={{ fontFamily: MONO_FONT, color: CHALK }}>
                {cur.exactVal(x0)}
              </p>
            </div>
            <div className="rounded-lg p-3 border" style={{ backgroundColor: INK_CARD, borderColor: "rgba(193,57,43,0.5)" }}>
              <p className="text-[10px] uppercase" style={{ fontFamily: MONO_FONT, color: "#F29C92" }}>
                Slope f'(x₀)
              </p>
              <p className="text-base sm:text-lg font-bold mt-0.5" style={{ fontFamily: MONO_FONT, color: BRICK }}>
                {cur.exactLabel(x0)}
              </p>
            </div>
            <div className="rounded-lg p-3 border" style={{ backgroundColor: INK_CARD, borderColor: showArea ? "rgba(203,163,92,0.5)" : INK_BORDER }}>
              <p className="text-[10px] uppercase" style={{ fontFamily: MONO_FONT, color: showArea ? GOLD : MUTED_DARK }}>
                Area 0→x₀
              </p>
              <p className="text-base sm:text-lg font-bold mt-0.5" style={{ fontFamily: MONO_FONT, color: showArea ? GOLD : MUTED_DARK }}>
                {showArea ? approxIntegral.toFixed(2) : "—"}
              </p>
            </div>
          </div>

          <div
            className="rounded-lg p-3.5 text-xs sm:text-sm leading-relaxed"
            style={{ backgroundColor: "rgba(203,163,92,0.1)", color: CHALK, fontFamily: BODY_FONT }}
          >
            <p className="font-semibold" style={{ color: GOLD }}>
              {moodText}
            </p>
            <p className="mt-1 opacity-80">{cur.note}</p>
          </div>
        </div>

        <p className="text-xs leading-relaxed px-1" style={{ fontFamily: BODY_FONT, color: MUTED_LIGHT }}>
          This is how we approach tough concepts in sessions — turning abstract formulas into
          pictures you can actually move around and feel.
        </p>
      </div>
    </div>
  );
}

function WarmupQuiz() {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [score, setScore] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);

  const q = MATH_QUIZ[index];
  const isAnswered = picked !== null;
  const isCorrect = picked === q.answerIndex;

  const handlePick = (optIdx) => {
    if (isAnswered) return;
    setPicked(optIdx);
    setAnsweredCount((c) => c + 1);
    if (optIdx === q.answerIndex) {
      setScore((s) => s + 1);
    }
  };

  const goTo = (nextIdx) => {
    setIndex(nextIdx);
    setPicked(null);
    setShowHint(false);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div
        className="rounded-2xl border p-6 sm:p-8"
        style={{
          backgroundColor: INK,
          borderColor: INK,
          boxShadow: `7px 7px 0px ${BRICK}`,
        }}
      >
        {/* Top bar: question chips & score */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b" style={{ borderColor: INK_BORDER }}>
          <div className="flex flex-wrap gap-2">
            {MATH_QUIZ.map((item, idx) => {
              const active = idx === index;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goTo(idx)}
                  className="px-3 py-1 rounded-full text-xs font-medium transition-all cursor-pointer"
                  style={{
                    fontFamily: MONO_FONT,
                    backgroundColor: active ? BRICK : "rgba(250,247,239,0.06)",
                    color: active ? CHALK : MUTED_DARK,
                  }}
                >
                  {item.level}
                </button>
              );
            })}
          </div>
          <div
            className="text-xs font-semibold px-3 py-1 rounded-md border"
            style={{ fontFamily: MONO_FONT, color: GOLD, borderColor: "rgba(203,163,92,0.4)" }}
          >
            Score: {score}/{answeredCount}
          </div>
        </div>

        {/* Question */}
        <div key={q.id} className="animate-pop-in">
          <p className="text-xs uppercase tracking-widest mb-2" style={{ fontFamily: MONO_FONT, color: GOLD }}>
            Problem {index + 1} of {MATH_QUIZ.length} · {q.level}
          </p>
          <h3 className="text-xl sm:text-2xl font-bold leading-snug mb-6" style={{ fontFamily: DISPLAY_FONT, color: CHALK }}>
            {q.prompt}
          </h3>

          {/* Options */}
          <div className="grid sm:grid-cols-2 gap-3 mb-5">
            {q.options.map((opt, optIdx) => {
              const selected = picked === optIdx;
              const right = optIdx === q.answerIndex;

              let bg = INK_CARD;
              let border = INK_BORDER;
              let text = CHALK;

              if (isAnswered) {
                if (right) {
                  bg = "rgba(46, 125, 79, 0.25)";
                  border = "#4ADE80";
                  text = "#DCFCE7";
                } else if (selected && !right) {
                  bg = "rgba(193, 57, 43, 0.28)";
                  border = BRICK;
                  text = "#FEE2E2";
                } else {
                  text = "rgba(250,247,239,0.45)";
                }
              }

              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handlePick(optIdx)}
                  disabled={isAnswered}
                  className="text-left px-4 py-3.5 rounded-xl border font-semibold transition-all duration-150 flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default hover:border-[#CBA35C]"
                  style={{
                    backgroundColor: bg,
                    borderColor: border,
                    color: text,
                    fontFamily: MONO_FONT,
                  }}
                >
                  <span>
                    <span className="opacity-50 mr-2">{String.fromCharCode(65 + optIdx)}.</span>
                    {opt}
                  </span>
                  {isAnswered && right && <span>✓</span>}
                  {isAnswered && selected && !right && <span>✕</span>}
                </button>
              );
            })}
          </div>

          {/* Hint toggle */}
          {!isAnswered && (
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setShowHint((h) => !h)}
                className="text-xs font-medium underline underline-offset-4 cursor-pointer transition-opacity hover:opacity-80"
                style={{ fontFamily: MONO_FONT, color: GOLD }}
              >
                {showHint ? "Hide hint" : "Stuck? Show a hint"}
              </button>
              {showHint && (
                <p className="text-xs sm:text-sm animate-pop-in w-full mt-1 px-3.5 py-2.5 rounded-lg" style={{ backgroundColor: "rgba(203,163,92,0.1)", color: "#F3E4BF", fontFamily: BODY_FONT }}>
                  Hint: {q.hint}
                </p>
              )}
            </div>
          )}

          {/* Walkthrough after answer */}
          {isAnswered && (
            <div
              className="animate-pop-in rounded-xl p-4 sm:p-5 border mt-2"
              style={{
                backgroundColor: isCorrect ? "rgba(46,125,79,0.14)" : "rgba(193,57,43,0.16)",
                borderColor: isCorrect ? "rgba(74,222,128,0.45)" : "rgba(193,57,43,0.5)",
              }}
            >
              <p className="text-sm font-bold mb-1" style={{ fontFamily: DISPLAY_FONT, color: isCorrect ? "#86EFAC" : "#FCA5A5" }}>
                {isCorrect ? "Nice work! You nailed it." : "Good try — let's walk through it together:"}
              </p>
              <p className="text-sm leading-relaxed" style={{ fontFamily: BODY_FONT, color: CHALK }}>
                {q.walkthrough}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => goTo((index + 1) % MATH_QUIZ.length)}
                  className="px-4 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer"
                  style={{ backgroundColor: BRICK, color: CHALK, fontFamily: BODY_FONT }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = BRICK_DARK)}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = BRICK)}
                >
                  Next problem →
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function MathLab() {
  const [tab, setTab] = useState("graph");

  return (
    <section
      id="lab"
      className="relative bg-paper-grid px-6 md:px-10 py-20 md:py-24 border-y"
      style={{ backgroundColor: PAPER, borderColor: PAPER_BORDER }}
    >
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p
                className="text-xs font-semibold uppercase tracking-widest mb-2"
                style={{ fontFamily: MONO_FONT, color: BRICK }}
              >
                02 · Interactive Preview
              </p>
              <h2
                className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight"
                style={{ fontFamily: DISPLAY_FONT, color: INK }}
              >
                See how math clicks
              </h2>
            </div>

            {/* Segmented Mode Switcher */}
            <div
              className="inline-flex p-1 rounded-xl border self-start md:self-auto"
              style={{ backgroundColor: "#E8E0CD", borderColor: PAPER_BORDER }}
              role="tablist"
              aria-label="Math lab activity"
            >
              {[
                { id: "graph", label: "Tangent Explorer" },
                { id: "quiz", label: "Warm-Up Quiz" },
              ].map((item) => {
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTab(item.id)}
                    className="px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer"
                    style={{
                      fontFamily: BODY_FONT,
                      backgroundColor: active ? INK : "transparent",
                      color: active ? CHALK : MUTED_LIGHT,
                    }}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div key={tab} className="animate-pop-in">
          {tab === "graph" ? <TangentExplorer /> : <WarmupQuiz />}
        </div>
      </div>
    </section>
  );
}
