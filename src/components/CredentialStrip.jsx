import { useEffect, useRef, useState } from "react";
import { STATS, MARQUEE_ITEMS } from "../data/content";
import {
  INK,
  PAPER,
  PAPER_BORDER,
  BRICK,
  GOLD,
  CHALK,
  DISPLAY_FONT,
  BODY_FONT,
  MONO_FONT,
  MUTED_LIGHT,
} from "../theme";
import Reveal from "./Reveal";

function AnimatedStatValue({ stat, trigger }) {
  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!trigger || prefersReduced) return;

    const duration = 900;
    const start = performance.now();
    let raf = 0;

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(eased * stat.target));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [trigger, stat.target, prefersReduced]);

  const shown = !trigger ? 0 : prefersReduced ? stat.target : val;

  return (
    <>
      {stat.prefix}
      {shown}
      {stat.suffix}
    </>
  );
}

export default function CredentialStrip() {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(() => typeof IntersectionObserver === "undefined");
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <section
        id="credentials"
        ref={sectionRef}
        className="relative bg-paper-dots px-6 md:px-10 py-14 md:py-16 border-y"
        style={{ backgroundColor: PAPER, borderColor: PAPER_BORDER }}
      >
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-8 lg:gap-10">
              {/* Left University badge */}
              <div
                className="lg:w-[270px] shrink-0 pl-5 pr-6 py-4 rounded-r-xl border-l-4"
                style={{
                  borderLeftColor: BRICK,
                  backgroundColor: "rgba(255, 255, 255, 0.52)",
                  boxShadow: "0 1px 0 rgba(23,20,15,0.06)",
                }}
              >
                <p
                  className="text-[11px] font-semibold uppercase tracking-widest mb-1"
                  style={{ fontFamily: MONO_FONT, color: BRICK }}
                >
                  Academic Background
                </p>
                <p
                  className="font-bold text-lg leading-snug"
                  style={{ fontFamily: DISPLAY_FONT, color: INK }}
                >
                  University of Waterloo
                </p>
                <p className="text-sm mt-0.5" style={{ fontFamily: BODY_FONT, color: MUTED_LIGHT }}>
                  Mathematics undergraduate
                </p>
                <div
                  className="mt-3 pt-3 border-t flex items-center justify-between gap-2"
                  style={{ borderColor: PAPER_BORDER }}
                >
                  <div>
                    <p className="text-base font-bold leading-none" style={{ fontFamily: DISPLAY_FONT, color: BRICK }}>
                      35+
                    </p>
                    <p className="text-[10px] font-medium mt-0.5" style={{ fontFamily: MONO_FONT, color: MUTED_LIGHT }}>
                      Sessions led
                    </p>
                  </div>
                  <div className="h-7 w-px" style={{ backgroundColor: PAPER_BORDER }} aria-hidden="true" />
                  <div>
                    <p className="text-base font-bold leading-none" style={{ fontFamily: DISPLAY_FONT, color: INK }}>
                      7
                    </p>
                    <p className="text-[10px] font-medium mt-0.5" style={{ fontFamily: MONO_FONT, color: MUTED_LIGHT }}>
                      Students taught
                    </p>
                  </div>
                  <div className="h-7 w-px" style={{ backgroundColor: PAPER_BORDER }} aria-hidden="true" />
                  <div>
                    <p className="text-base font-bold leading-none" style={{ fontFamily: DISPLAY_FONT, color: INK }}>
                      9–12
                    </p>
                    <p className="text-[10px] font-medium mt-0.5" style={{ fontFamily: MONO_FONT, color: MUTED_LIGHT }}>
                      Grades
                    </p>
                  </div>
                </div>
              </div>

              {/* Interactive stat cards */}
              <dl className="grid grid-cols-2 md:grid-cols-4 gap-4 flex-1">
                {STATS.map((s) => {
                  const isActive = activeId === s.id;
                  return (
                    <div
                      key={s.id}
                      onMouseEnter={() => setActiveId(s.id)}
                      onMouseLeave={() => setActiveId(null)}
                      onClick={() => setActiveId((prev) => (prev === s.id ? null : s.id))}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveId((prev) => (prev === s.id ? null : s.id));
                        }
                      }}
                      className="group relative rounded-xl p-4 border transition-all duration-200 cursor-pointer flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-offset-2"
                      style={{
                        backgroundColor: isActive ? INK : "rgba(255, 255, 255, 0.72)",
                        borderColor: isActive ? INK : PAPER_BORDER,
                        transform: isActive ? "translateY(-4px)" : "translateY(0)",
                        boxShadow: isActive ? `5px 5px 0px ${BRICK}` : "0 2px 8px rgba(23,20,15,0.04)",
                        outlineColor: BRICK,
                      }}
                    >
                      <dt
                        className="text-3xl md:text-[2.1rem] font-bold leading-none transition-colors duration-200"
                        style={{
                          fontFamily: DISPLAY_FONT,
                          color: isActive ? GOLD : BRICK,
                        }}
                      >
                        <AnimatedStatValue stat={s} trigger={inView} />
                      </dt>
                      <dd
                        className="text-xs font-medium mt-2 leading-snug transition-colors duration-200"
                        style={{
                          fontFamily: BODY_FONT,
                          color: isActive ? CHALK : MUTED_LIGHT,
                        }}
                      >
                        {isActive ? s.detail : s.label}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Kinetic Ticker Marquee */}
      <div
        className="marquee-wrap overflow-hidden py-3 border-b select-none"
        style={{ backgroundColor: BRICK, borderColor: "rgba(23,20,15,0.2)" }}
        aria-hidden="true"
      >
        <div className="animate-marquee flex items-center">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item.text}-${idx}`}
              className="flex items-center gap-3 px-6 text-xs sm:text-sm font-semibold tracking-wide uppercase whitespace-nowrap"
              style={{ fontFamily: MONO_FONT, color: CHALK }}
            >
              <span
                className="text-base leading-none"
                style={{ color: "#FFE2AA" }}
              >
                {item.symbol}
              </span>
              <span>{item.text}</span>
              <span className="ml-4 opacity-40">•</span>
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
