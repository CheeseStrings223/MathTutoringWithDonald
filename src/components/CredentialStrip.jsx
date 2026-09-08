import WaterlooSeal from "./icons/WaterlooSeal";
import { INK, PAPER, BRICK, DISPLAY_FONT, BODY_FONT } from "../theme";

const STATS = [
  { value: "Top 25%", label: "2025 Canadian Senior Math Contest" },
  { value: "Top 10%", label: "2024 Canadian Computing Competition" },
  { value: "96", label: "Advanced Functions" },
  { value: "99", label: "Calculus & Vectors" },
];

export default function CredentialStrip() {
  return (
    <section id="credentials" className="px-6 md:px-16 py-14" style={{ backgroundColor: PAPER }}>
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center gap-10">
        <div className="flex items-center gap-5 md:pr-10 md:border-r" style={{ borderColor: "#D8CFB8" }}>
          <WaterlooSeal size={72} />
          <div style={{ fontFamily: BODY_FONT }}>
            <p className="font-semibold" style={{ color: INK }}>
              University of Waterloo
            </p>
            <p className="text-sm" style={{ color: "#5C5647" }}>
              Mathematics undergraduate
            </p>
            <p className="text-sm mt-1" style={{ color: "#5C5647" }}>
              1+ year tutoring students K&ndash;12
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-6 flex-1">
          {STATS.map((s) => (
            <div key={s.label}>
              <dt className="text-2xl md:text-3xl font-bold" style={{ fontFamily: DISPLAY_FONT, color: BRICK }}>
                {s.value}
              </dt>
              <dd className="text-xs mt-1" style={{ fontFamily: BODY_FONT, color: "#5C5647" }}>
                {s.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
