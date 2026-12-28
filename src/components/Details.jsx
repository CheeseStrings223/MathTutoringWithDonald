import { useState } from "react";
import Reveal from "./Reveal";
import Button from "./Button";
import { DETAILS_PILLARS, ESTIMATOR_LEVELS, FAQS } from "../data/content";
import {
  INK,
  INK_CARD,
  INK_BORDER,
  PAPER,
  PAPER_BORDER,
  BRICK,
  GOLD,
  CHALK,
  MUTED_DARK,
  MUTED_LIGHT,
  DISPLAY_FONT,
  BODY_FONT,
  MONO_FONT,
} from "../theme";

export default function Details({ onUsePlan }) {
  const [levelId, setLevelId] = useState("func");
  const [format, setFormat] = useState("online");
  const [sessionsPerWeek, setSessionsPerWeek] = useState(1);
  const [openFaq, setOpenFaq] = useState(0);

  const selectedLevel = ESTIMATOR_LEVELS.find((l) => l.id === levelId) || ESTIMATOR_LEVELS[0];
  const perSession = format === "online" ? selectedLevel.onlineRate : selectedLevel.inPersonRate;
  const monthlyApprox = perSession * sessionsPerWeek * 4;

  return (
    <section
      id="details"
      className="relative bg-chalk-grid px-6 md:px-10 py-20 md:py-24"
      style={{ backgroundColor: INK }}
    >
      <div className="max-w-6xl mx-auto">
        {/* 3 signature pillars */}
        <Reveal>
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-2"
            style={{ fontFamily: MONO_FONT, color: GOLD }}
          >
            03 · How It Works
          </p>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-10"
            style={{ fontFamily: DISPLAY_FONT, color: CHALK }}
          >
            Built around the student
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-5 mb-16">
          {DETAILS_PILLARS.map((c, idx) => (
            <Reveal key={c.id} delay={idx * 70}>
              <div
                className="h-full rounded-2xl p-6 border transition-all duration-200 hover:-translate-y-1 group"
                style={{
                  backgroundColor: INK_CARD,
                  borderColor: INK_BORDER,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = GOLD;
                  e.currentTarget.style.boxShadow = `5px 5px 0px ${BRICK}`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = INK_BORDER;
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div className="flex items-center justify-between mb-4">
                  <span
                    className="text-xs font-bold px-2.5 py-1 rounded-md"
                    style={{ backgroundColor: "rgba(193,57,43,0.18)", color: "#F29C92", fontFamily: MONO_FONT }}
                  >
                    {c.badge}
                  </span>
                  <span className="text-[11px]" style={{ fontFamily: MONO_FONT, color: GOLD }}>
                    {c.accent}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2.5" style={{ fontFamily: DISPLAY_FONT, color: CHALK }}>
                  {c.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ fontFamily: BODY_FONT, color: MUTED_DARK }}>
                  {c.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Interactive Estimator + FAQ */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Rate Estimator */}
          <Reveal className="lg:col-span-6">
            <div
              className="rounded-2xl border p-6 sm:p-7"
              style={{
                backgroundColor: PAPER,
                borderColor: PAPER_BORDER,
                boxShadow: `7px 7px 0px ${GOLD}`,
              }}
            >
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-widest mb-1" style={{ fontFamily: MONO_FONT, color: BRICK }}>
                    Session Estimator
                  </p>
                  <h3 className="text-2xl font-bold" style={{ fontFamily: DISPLAY_FONT, color: INK }}>
                    Estimate your rate
                  </h3>
                </div>
                <span
                  className="text-xs font-bold px-2.5 py-1 rounded-md shrink-0"
                  style={{ backgroundColor: INK, color: GOLD, fontFamily: MONO_FONT }}
                >
                  $20–$30
                </span>
              </div>

              {/* Level picker */}
              <div className="mb-5">
                <p className="text-xs font-semibold mb-2" style={{ fontFamily: BODY_FONT, color: INK }}>
                  Grade / Course level
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {ESTIMATOR_LEVELS.map((lvl) => {
                    const active = lvl.id === levelId;
                    return (
                      <button
                        key={lvl.id}
                        type="button"
                        onClick={() => setLevelId(lvl.id)}
                        className="text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer"
                        style={{
                          fontFamily: BODY_FONT,
                          backgroundColor: active ? INK : "rgba(255,255,255,0.68)",
                          borderColor: active ? INK : PAPER_BORDER,
                          color: active ? CHALK : INK,
                        }}
                      >
                        {lvl.short}
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs mt-2" style={{ fontFamily: BODY_FONT, color: MUTED_LIGHT }}>
                  {selectedLevel.note}
                </p>
              </div>

              {/* Format & weekly frequency */}
              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                <div>
                  <p className="text-xs font-semibold mb-2" style={{ fontFamily: BODY_FONT, color: INK }}>
                    Format
                  </p>
                  <div className="inline-flex w-full p-1 rounded-xl border" style={{ backgroundColor: "#E8E0CD", borderColor: PAPER_BORDER }}>
                    {[
                      { id: "online", label: "Online" },
                      { id: "in-person", label: "In-person" },
                    ].map((opt) => {
                      const active = format === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setFormat(opt.id)}
                          className="flex-1 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer"
                          style={{
                            fontFamily: BODY_FONT,
                            backgroundColor: active ? BRICK : "transparent",
                            color: active ? CHALK : MUTED_LIGHT,
                          }}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold mb-2" style={{ fontFamily: BODY_FONT, color: INK }}>
                    Sessions per week
                  </p>
                  <div className="inline-flex w-full p-1 rounded-xl border" style={{ backgroundColor: "#E8E0CD", borderColor: PAPER_BORDER }}>
                    {[1, 2, 3].map((num) => {
                      const active = sessionsPerWeek === num;
                      return (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setSessionsPerWeek(num)}
                          className="flex-1 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer"
                          style={{
                            fontFamily: MONO_FONT,
                            backgroundColor: active ? INK : "transparent",
                            color: active ? CHALK : MUTED_LIGHT,
                          }}
                        >
                          {num}×
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Result readout */}
              <div
                className="rounded-xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 border"
                style={{ backgroundColor: INK, borderColor: INK }}
              >
                <div>
                  <p className="text-[10px] uppercase tracking-widest" style={{ fontFamily: MONO_FONT, color: GOLD }}>
                    Estimated per session
                  </p>
                  <p
                    key={`${perSession}`}
                    className="animate-pop-in text-3xl sm:text-4xl font-bold leading-none mt-1"
                    style={{ fontFamily: DISPLAY_FONT, color: CHALK }}
                  >
                    ${perSession}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-widest" style={{ fontFamily: MONO_FONT, color: MUTED_DARK }}>
                    Approx. monthly ({sessionsPerWeek * 4} sessions)
                  </p>
                  <p className="text-xl font-bold mt-1" style={{ fontFamily: MONO_FONT, color: GOLD }}>
                    ${monthlyApprox}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-[11px] max-w-[260px]" style={{ fontFamily: BODY_FONT, color: MUTED_LIGHT }}>
                  Estimate only — exact pricing depends on material and grade level ($20–$30 range).
                </p>
                <Button
                  size="compact"
                  onClick={() =>
                    onUsePlan({
                      level: selectedLevel.contactTopic,
                      format: format === "online" ? "Online" : "In-person (Waterloo / GTA)",
                      sessionsPerWeek,
                    })
                  }
                >
                  <span>Use in inquiry</span>
                  <span>→</span>
                </Button>
              </div>
            </div>
          </Reveal>

          {/* Interactive FAQ Accordion */}
          <Reveal className="lg:col-span-6" delay={90}>
            <div className="space-y-3">
              <div className="mb-4">
                <p className="text-[11px] font-semibold uppercase tracking-widest mb-1" style={{ fontFamily: MONO_FONT, color: GOLD }}>
                  Quick Answers
                </p>
                <h3 className="text-2xl sm:text-3xl font-bold" style={{ fontFamily: DISPLAY_FONT, color: CHALK }}>
                  Common questions
                </h3>
              </div>

              {FAQS.map((item, idx) => {
                const open = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="rounded-xl border overflow-hidden transition-colors duration-200"
                    style={{
                      backgroundColor: open ? INK_CARD : "rgba(33, 29, 22, 0.5)",
                      borderColor: open ? GOLD : INK_BORDER,
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? -1 : idx)}
                      aria-expanded={open}
                      className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-semibold" style={{ fontFamily: BODY_FONT, color: CHALK }}>
                        {item.q}
                      </span>
                      <span
                        className="w-7 h-7 shrink-0 rounded-full flex items-center justify-center text-sm font-bold transition-transform duration-200"
                        style={{
                          fontFamily: MONO_FONT,
                          backgroundColor: open ? BRICK : "rgba(250,247,239,0.08)",
                          color: open ? CHALK : GOLD,
                          transform: open ? "rotate(45deg)" : "rotate(0deg)",
                        }}
                      >
                        +
                      </span>
                    </button>
                    <div
                      className={`overflow-hidden transition-all duration-300 ${
                        open ? "max-h-48 opacity-100" : "max-h-0 opacity-0"
                      }`}
                    >
                      <p
                        className="px-5 pb-4 text-sm leading-relaxed"
                        style={{ fontFamily: BODY_FONT, color: MUTED_DARK }}
                      >
                        {item.a}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
