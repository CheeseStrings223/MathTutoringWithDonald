import ServiceIcon from "./icons/ServiceIcon";
import { INK, GOLD, CHALK, DISPLAY_FONT, BODY_FONT } from "../theme";

const ITEMS = [
  { icon: "bars", label: "All math levels, K–12" },
  { icon: "book", label: "Middle school math" },
  { icon: "plus", label: "High school math" },
  { icon: "function", label: "Functions" },
  { icon: "triangle", label: "Advanced functions" },
  { icon: "integral", label: "Calculus and vectors" },
];

export default function Services() {
  return (
    <section id="services" className="px-6 md:px-16 py-20" style={{ backgroundColor: INK }}>
      <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-12">
        <div className="md:col-span-2">
          <h2 className="text-3xl font-bold" style={{ fontFamily: DISPLAY_FONT, color: CHALK }}>
            What we cover
          </h2>
          <p className="mt-4 text-sm max-w-xs" style={{ fontFamily: BODY_FONT, color: "#B8B2A2" }}>
            From early number sense to calculus, sessions are built around whatever
            your current course actually assigns.
          </p>
        </div>

        <ul className="md:col-span-3 divide-y" style={{ borderColor: "#332E24" }}>
          {ITEMS.map((item) => (
            <li key={item.label} className="flex items-center gap-4 py-4">
              <ServiceIcon name={item.icon} color={GOLD} />
              <span style={{ fontFamily: BODY_FONT, color: CHALK }} className="text-base">
                {item.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
