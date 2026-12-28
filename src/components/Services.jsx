import ServiceIcon from "./icons/ServiceIcon";
import Reveal from "./Reveal";
import Button from "./Button";
import { SERVICES } from "../data/content";
import {
  INK,
  INK_CARD,
  INK_BORDER,
  BRICK,
  GOLD,
  CHALK,
  MUTED_DARK,
  DISPLAY_FONT,
  BODY_FONT,
  MONO_FONT,
} from "../theme";

function MiniDiagram({ id }) {
  const strokeMain = GOLD;
  const strokeAccent = BRICK;
  const grid = "rgba(250,247,239,0.08)";

  return (
    <svg viewBox="0 0 220 96" className="w-full h-24 rounded-lg" style={{ backgroundColor: "#14110D" }} aria-hidden="true">
      {/* subtle grid */}
      {[44, 88, 132, 176].map((x) => (
        <line key={x} x1={x} y1="0" x2={x} y2="96" stroke={grid} strokeWidth="1" />
      ))}
      {[24, 48, 72].map((y) => (
        <line key={y} x1="0" y1={y} x2="220" y2={y} stroke={grid} strokeWidth="1" />
      ))}

      {id === "all-hs" && (
        <g>
          <rect x="28" y="62" width="22" height="22" rx="3" fill={strokeMain} opacity="0.45" />
          <rect x="64" y="48" width="22" height="36" rx="3" fill={strokeMain} opacity="0.65" />
          <rect x="100" y="34" width="22" height="50" rx="3" fill={strokeMain} opacity="0.85" />
          <rect x="136" y="20" width="22" height="64" rx="3" fill={strokeAccent} />
          <path d="M24 68 L74 52 L114 38 L152 20 L188 12" fill="none" stroke={CHALK} strokeWidth="1.8" strokeDasharray="4 3" />
          <circle cx="188" cy="12" r="4" fill={GOLD} />
        </g>
      )}

      {id === "grade-9" && (
        <g>
          {/* Linear relation y = mx + b with rise/run */}
          <line x1="20" y1="68" x2="200" y2="68" stroke="rgba(250,247,239,0.28)" strokeWidth="1.2" />
          <line x1="60" y1="10" x2="60" y2="86" stroke="rgba(250,247,239,0.28)" strokeWidth="1.2" />
          <line x1="36" y1="78" x2="188" y2="16" stroke={strokeMain} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M 88 57 L 138 57 L 138 36" fill="none" stroke="rgba(250,247,239,0.45)" strokeWidth="1.4" strokeDasharray="3 3" />
          <circle cx="88" cy="57" r="4" fill={strokeAccent} stroke={CHALK} strokeWidth="1.2" />
          <circle cx="138" cy="36" r="4" fill={strokeAccent} stroke={CHALK} strokeWidth="1.2" />
          <text x="150" y="64" fill={GOLD} fontSize="11" fontFamily={MONO_FONT} fontWeight="600">
            m = rise/run
          </text>
        </g>
      )}

      {id === "grade-10" && (
        <g>
          {/* Parabola + roots */}
          <line x1="20" y1="68" x2="200" y2="68" stroke="rgba(250,247,239,0.28)" strokeWidth="1.2" />
          <line x1="110" y1="10" x2="110" y2="86" stroke="rgba(250,247,239,0.28)" strokeWidth="1.2" />
          <path d="M 52 14 Q 110 116 168 14" fill="none" stroke={strokeMain} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="76" cy="68" r="4.5" fill={strokeAccent} stroke={CHALK} strokeWidth="1.2" />
          <circle cx="144" cy="68" r="4.5" fill={strokeAccent} stroke={CHALK} strokeWidth="1.2" />
          <circle cx="110" cy="65" r="3" fill={GOLD} />
        </g>
      )}

      {id === "functions" && (
        <g>
          {/* Sinusoidal transformation */}
          <line x1="14" y1="48" x2="206" y2="48" stroke="rgba(250,247,239,0.25)" strokeWidth="1.2" />
          <path
            d="M 16 48 C 36 16, 56 16, 76 48 C 96 80, 116 80, 136 48 C 156 16, 176 16, 196 48"
            fill="none"
            stroke="rgba(250,247,239,0.3)"
            strokeWidth="1.6"
            strokeDasharray="4 4"
          />
          <path
            d="M 16 62 C 36 18, 56 18, 76 48 C 96 78, 116 78, 136 48 C 156 18, 176 18, 196 48"
            fill="none"
            stroke={strokeAccent}
            strokeWidth="2.6"
            strokeLinecap="round"
            transform="translate(8, 0)"
          />
          <circle cx="54" cy="25" r="4" fill={GOLD} />
        </g>
      )}

      {id === "advanced-functions" && (
        <g>
          {/* Unit circle + wave projection */}
          <circle cx="62" cy="48" r="28" fill="none" stroke={strokeMain} strokeWidth="2" />
          <line x1="24" y1="48" x2="204" y2="48" stroke="rgba(250,247,239,0.2)" strokeWidth="1" />
          <line x1="62" y1="48" x2="82" y2="28" stroke={strokeAccent} strokeWidth="2.2" />
          <line x1="82" y1="28" x2="82" y2="48" stroke={GOLD} strokeWidth="1.5" strokeDasharray="3 2" />
          <line x1="82" y1="28" x2="128" y2="28" stroke="rgba(250,247,239,0.35)" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="82" cy="28" r="4" fill={CHALK} />
          <path
            d="M 106 48 C 120 20, 136 20, 150 48 C 164 76, 180 76, 194 48"
            fill="none"
            stroke={strokeMain}
            strokeWidth="2.2"
          />
          <circle cx="128" cy="28" r="3.5" fill={strokeAccent} />
        </g>
      )}

      {id === "calculus" && (
        <g>
          {/* Area under curve + tangent */}
          <line x1="16" y1="74" x2="206" y2="74" stroke="rgba(250,247,239,0.28)" strokeWidth="1.2" />
          <path
            d="M 48 74 L 48 64 C 76 58, 102 42, 134 26 L 134 74 Z"
            fill={strokeMain}
            opacity="0.22"
          />
          <path
            d="M 22 68 C 72 64, 118 32, 192 14"
            fill="none"
            stroke={strokeMain}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Tangent line */}
          <line x1="78" y1="68" x2="178" y2="12" stroke={strokeAccent} strokeWidth="2.2" />
          <circle cx="128" cy="40" r="4.5" fill={strokeAccent} stroke={CHALK} strokeWidth="1.5" />
        </g>
      )}
    </svg>
  );
}

export default function Services({ selectedId, onSelectId, onAskAboutTopic }) {
  const active = SERVICES.find((s) => s.id === selectedId) || SERVICES[5];

  return (
    <section
      id="services"
      className="relative bg-chalk-grid px-6 md:px-10 py-20 md:py-24"
      style={{ backgroundColor: INK }}
    >
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p
                className="text-xs font-semibold uppercase tracking-widest mb-2"
                style={{ fontFamily: MONO_FONT, color: GOLD }}
              >
                01 · Curriculum &amp; Courses
              </p>
              <h2
                className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight"
                style={{ fontFamily: DISPLAY_FONT, color: CHALK }}
              >
                What we cover
              </h2>
            </div>
            <p className="text-sm sm:text-base max-w-md leading-relaxed" style={{ fontFamily: BODY_FONT, color: MUTED_DARK }}>
              From early number sense to calculus, sessions are built around whatever your current
              course actually assigns. Pick a level to explore typical topics.
            </p>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Interactive list of services */}
          <ul className="lg:col-span-6 space-y-3" role="tablist" aria-label="Math tutoring levels">
            {SERVICES.map((item, idx) => {
              const isSelected = item.id === active.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => onSelectId(item.id)}
                    onMouseEnter={() => onSelectId(item.id)}
                    className="w-full text-left flex items-center justify-between gap-4 px-5 py-4 rounded-xl border transition-all duration-200 cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2"
                    style={{
                      backgroundColor: isSelected ? INK_CARD : "rgba(33, 29, 22, 0.55)",
                      borderColor: isSelected ? GOLD : INK_BORDER,
                      transform: isSelected ? "translateX(6px)" : "translateX(0)",
                      boxShadow: isSelected ? `4px 4px 0px ${BRICK}` : "none",
                      outlineColor: GOLD,
                    }}
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <span
                        className="w-10 h-10 shrink-0 rounded-lg flex items-center justify-center border transition-colors duration-200"
                        style={{
                          backgroundColor: isSelected ? BRICK : "#1B1712",
                          borderColor: isSelected ? BRICK : INK_BORDER,
                        }}
                      >
                        <ServiceIcon name={item.icon} color={isSelected ? CHALK : GOLD} />
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <span
                            className="text-base font-semibold truncate"
                            style={{ fontFamily: BODY_FONT, color: CHALK }}
                          >
                            {item.label}
                          </span>
                          <span
                            className="text-[10px] font-medium px-2 py-0.5 rounded-full"
                            style={{
                              fontFamily: MONO_FONT,
                              backgroundColor: isSelected ? "rgba(203,163,92,0.18)" : "rgba(250,247,239,0.06)",
                              color: isSelected ? GOLD : MUTED_DARK,
                            }}
                          >
                            {item.levelTag}
                          </span>
                        </div>
                        <p className="text-xs mt-0.5" style={{ fontFamily: MONO_FONT, color: "rgba(184,178,162,0.72)" }}>
                          {item.rateLabel}
                        </p>
                      </div>
                    </div>

                    <span
                      className="text-sm font-mono transition-transform duration-200 shrink-0"
                      style={{
                        color: isSelected ? GOLD : "rgba(250,247,239,0.3)",
                        transform: isSelected ? "translateX(3px)" : "none",
                        fontFamily: MONO_FONT,
                      }}
                    >
                      {String(idx + 1).padStart(2, "0")} →
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Right: Live Detail Preview Panel */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <div
              key={active.id}
              className="animate-pop-in rounded-2xl border p-6 sm:p-7"
              style={{
                backgroundColor: INK_CARD,
                borderColor: "rgba(203, 163, 92, 0.35)",
                boxShadow: "0 20px 50px -20px rgba(0,0,0,0.65)",
              }}
              role="tabpanel"
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <span
                    className="inline-block text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md mb-2.5"
                    style={{ backgroundColor: "rgba(193,57,43,0.2)", color: "#F29C92", fontFamily: MONO_FONT }}
                  >
                    {active.levelTag}
                  </span>
                  <h3
                    className="text-2xl sm:text-3xl font-bold leading-tight"
                    style={{ fontFamily: DISPLAY_FONT, color: CHALK }}
                  >
                    {active.label}
                  </h3>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-[10px] uppercase tracking-wider" style={{ fontFamily: MONO_FONT, color: MUTED_DARK }}>
                    Typical rate
                  </p>
                  <p className="text-sm sm:text-base font-bold" style={{ fontFamily: MONO_FONT, color: GOLD }}>
                    {active.rateLabel}
                  </p>
                </div>
              </div>

              <MiniDiagram id={active.id} />

              <p className="mt-5 text-sm sm:text-[15px] leading-relaxed" style={{ fontFamily: BODY_FONT, color: "rgba(250,247,239,0.84)" }}>
                {active.summary}
              </p>

              {/* Key equation chip */}
              <div
                className="mt-4 px-3.5 py-2.5 rounded-lg border flex items-center justify-between gap-3"
                style={{ backgroundColor: "#14110D", borderColor: INK_BORDER }}
              >
                <span className="text-[10px] uppercase tracking-widest shrink-0" style={{ fontFamily: MONO_FONT, color: MUTED_DARK }}>
                  Key idea
                </span>
                <span className="text-xs sm:text-sm font-medium truncate" style={{ fontFamily: MONO_FONT, color: GOLD }}>
                  {active.formula}
                </span>
              </div>

              {/* Topics checklist */}
              <ul className="mt-5 grid sm:grid-cols-2 gap-2.5">
                {active.topics.map((topic) => (
                  <li
                    key={topic}
                    className="flex items-start gap-2.5 text-xs sm:text-sm"
                    style={{ fontFamily: BODY_FONT, color: CHALK }}
                  >
                    <span className="mt-1 w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: BRICK }} />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-5 border-t flex flex-wrap items-center justify-between gap-4" style={{ borderColor: INK_BORDER }}>
                <span className="text-xs" style={{ fontFamily: BODY_FONT, color: MUTED_DARK }}>
                  Online or in-person (Waterloo &amp; GTA)
                </span>
                <Button
                  onClick={() => onAskAboutTopic(active.label)}
                  size="compact"
                  variant="gold"
                >
                  <span>Ask about this level</span>
                  <span>→</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
