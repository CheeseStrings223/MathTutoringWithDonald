import { useMemo, useState } from "react";
import Reveal from "./Reveal";
import Button from "./Button";
import {
  INK,
  BRICK,
  GOLD,
  CHALK,
  DISPLAY_FONT,
  BODY_FONT,
  MONO_FONT,
  CONTACT_EMAIL,
} from "../theme";

const TOPIC_OPTIONS = [
  "All high school math",
  "Grade 9 math",
  "Grade 10 math",
  "Functions",
  "Advanced functions",
  "Calculus and vectors",
];

export default function Contact({ inquiry, onChangeInquiry }) {
  const { name, level, format, goal } = inquiry;
  const [copied, setCopied] = useState(null); // "email" | "message" | null

  const updateField = (field, value) => {
    onChangeInquiry((prev) => ({ ...prev, [field]: value }));
  };

  const subject = useMemo(
    () => `Math Tutoring Inquiry — ${level}`,
    [level]
  );

  const composedBody = useMemo(() => {
    const lines = [
      `Hi Donald,`,
      ``,
      name.trim()
        ? `My name is ${name.trim()}. I'm interested in tutoring for ${level} (${format}).`
        : `I'm interested in tutoring for ${level} (${format}).`,
    ];
    if (goal.trim()) {
      lines.push(``, goal.trim());
    }
    lines.push(``, `When are you typically available for a first session?`, ``, `Thanks!`);
    return lines.join("\n");
  }, [name, level, format, goal]);

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(composedBody)}`;

  const copyText = async (text, kind) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(kind);
    setTimeout(() => setCopied((prev) => (prev === kind ? null : prev)), 2200);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-brick-grid px-6 md:px-10 py-20 md:py-24"
      style={{ backgroundColor: BRICK }}
    >
      {/* Decorative subtle giant symbol */}
      <span
        aria-hidden="true"
        className="hidden lg:block absolute -right-10 -bottom-24 text-[22rem] leading-none font-bold select-none pointer-events-none opacity-[0.07]"
        style={{ fontFamily: DISPLAY_FONT, color: CHALK }}
      >
        ∑
      </span>

      <div className="max-w-6xl mx-auto relative z-10 grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left: Direct Contact Headline & Quick Email Copy */}
        <Reveal className="lg:col-span-5">
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-3"
            style={{ fontFamily: MONO_FONT, color: "#FFE2AA" }}
          >
            04 · Book a Session
          </p>
          <h2
            className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.02]"
            style={{ fontFamily: DISPLAY_FONT, color: CHALK }}
          >
            Let's get in touch
          </h2>
          <p className="mt-5 text-base leading-relaxed max-w-sm" style={{ fontFamily: BODY_FONT, color: "#FCE3DE" }}>
            Reach out with any questions, or build a quick message to book your first session.
          </p>

          {/* Direct Email Card */}
          <div
            className="mt-8 rounded-2xl p-5 border"
            style={{
              backgroundColor: "rgba(23, 20, 15, 0.24)",
              borderColor: "rgba(250, 247, 239, 0.25)",
            }}
          >
            <p className="text-[11px] uppercase tracking-widest mb-1.5" style={{ fontFamily: MONO_FONT, color: "#FFE2AA" }}>
              Direct Email
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-base sm:text-lg font-bold break-all underline underline-offset-4 hover:opacity-85 transition-opacity"
              style={{ fontFamily: BODY_FONT, color: CHALK }}
            >
              {CONTACT_EMAIL}
            </a>

            <div className="mt-4 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => copyText(CONTACT_EMAIL, "email")}
                className="px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer border"
                style={{
                  fontFamily: MONO_FONT,
                  backgroundColor: copied === "email" ? INK : "rgba(250,247,239,0.12)",
                  borderColor: copied === "email" ? GOLD : "rgba(250,247,239,0.3)",
                  color: copied === "email" ? GOLD : CHALK,
                }}
              >
                {copied === "email" ? "✓ Email copied!" : "Copy email address"}
              </button>
            </div>
          </div>

          <p className="mt-5 text-xs" style={{ fontFamily: MONO_FONT, color: "#F8D2CB" }}>
            Waterloo &amp; the GTA in-person · Online everywhere
          </p>
        </Reveal>

        {/* Right: Interactive Inquiry Builder */}
        <Reveal className="lg:col-span-7" delay={80}>
          <div
            className="rounded-2xl p-6 sm:p-8 border"
            style={{
              backgroundColor: INK,
              borderColor: "rgba(250,247,239,0.12)",
              boxShadow: "10px 10px 0px rgba(23, 20, 15, 0.45)",
            }}
          >
            <div className="flex items-center justify-between gap-3 mb-6">
              <h3 className="text-xl font-bold" style={{ fontFamily: DISPLAY_FONT, color: CHALK }}>
                Quick inquiry builder
              </h3>
              <span className="text-[11px] px-2.5 py-1 rounded-full" style={{ backgroundColor: "rgba(203,163,92,0.16)", color: GOLD, fontFamily: MONO_FONT }}>
                Ready to send
              </span>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold mb-1.5"
                  style={{ fontFamily: BODY_FONT, color: "#D4CEBE" }}
                >
                  Your name (optional)
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => updateField("name", e.target.value)}
                  placeholder="Alex"
                  className="w-full px-3.5 py-2.5 rounded-lg border text-sm focus:outline-none focus:border-[#CBA35C] transition-colors"
                  style={{
                    backgroundColor: "#242018",
                    borderColor: "#383227",
                    color: CHALK,
                    fontFamily: BODY_FONT,
                  }}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-level"
                  className="block text-xs font-semibold mb-1.5"
                  style={{ fontFamily: BODY_FONT, color: "#D4CEBE" }}
                >
                  Level / Course
                </label>
                <select
                  id="contact-level"
                  value={level}
                  onChange={(e) => updateField("level", e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border text-sm focus:outline-none focus:border-[#CBA35C] transition-colors cursor-pointer"
                  style={{
                    backgroundColor: "#242018",
                    borderColor: "#383227",
                    color: CHALK,
                    fontFamily: BODY_FONT,
                  }}
                >
                  {!TOPIC_OPTIONS.includes(level) && <option value={level}>{level}</option>}
                  {TOPIC_OPTIONS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mb-4">
              <span className="block text-xs font-semibold mb-1.5" style={{ fontFamily: BODY_FONT, color: "#D4CEBE" }}>
                Preferred format
              </span>
              <div className="flex flex-wrap gap-2">
                {["Online", "In-person (Waterloo / GTA)", "Either works"].map((opt) => {
                  const active = format === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => updateField("format", opt)}
                      className="px-3.5 py-1.5 rounded-lg border text-xs font-semibold transition-all cursor-pointer"
                      style={{
                        fontFamily: BODY_FONT,
                        backgroundColor: active ? GOLD : "#242018",
                        borderColor: active ? GOLD : "#383227",
                        color: active ? INK : "#D4CEBE",
                      }}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mb-5">
              <label
                htmlFor="contact-goal"
                className="block text-xs font-semibold mb-1.5"
                style={{ fontFamily: BODY_FONT, color: "#D4CEBE" }}
              >
                What are you hoping to work on? (optional)
              </label>
              <textarea
                id="contact-goal"
                rows={3}
                value={goal}
                onChange={(e) => updateField("goal", e.target.value)}
                placeholder="e.g. Preparing for the midterm, feeling more confident with trig identities, weekly homework help..."
                className="w-full px-3.5 py-2.5 rounded-lg border text-sm resize-none focus:outline-none focus:border-[#CBA35C] transition-colors"
                style={{
                  backgroundColor: "#242018",
                  borderColor: "#383227",
                  color: CHALK,
                  fontFamily: BODY_FONT,
                }}
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button href={mailtoHref} className="flex-1 sm:flex-initial">
                <span>Open in Email App</span>
                <span>→</span>
              </Button>
              <button
                type="button"
                onClick={() => copyText(`Subject: ${subject}\n\n${composedBody}`, "message")}
                className="px-4 py-3 rounded-md border text-xs sm:text-sm font-semibold transition-all cursor-pointer hover:border-[#CBA35C]"
                style={{
                  fontFamily: BODY_FONT,
                  borderColor: copied === "message" ? GOLD : "#383227",
                  backgroundColor: copied === "message" ? "rgba(203,163,92,0.16)" : "#242018",
                  color: copied === "message" ? GOLD : CHALK,
                }}
              >
                {copied === "message" ? "✓ Message copied" : "Copy message"}
              </button>
            </div>

            <p className="mt-4 text-[11px]" style={{ fontFamily: MONO_FONT, color: "rgba(184,178,162,0.7)" }}>
              No account needed — launches your default email app or copies your ready-to-paste note.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
