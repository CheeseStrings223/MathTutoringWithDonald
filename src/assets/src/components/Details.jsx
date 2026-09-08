import { INK, PAPER, DISPLAY_FONT, BODY_FONT } from "../theme";

const COLS = [
  {
    title: "In-person and online",
    body: "Available in Waterloo and the GTA, and virtually everywhere else over video call.",
  },
  {
    title: "Competitive pricing",
    body: "Sessions range from $20 to $30, depending on the material and grade level.",
  },
  {
    title: "Anyone can be great at math",
    body: "With the right guidance and the right mindset, any student can build real confidence.",
  },
];

export default function Details() {
  return (
    <section className="px-6 md:px-16 py-20" style={{ backgroundColor: PAPER }}>
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:divide-x-2" style={{ borderColor: INK }}>
        {COLS.map((c, i) => (
          <div
            key={c.title}
            className={`flex-1 py-6 md:py-0 ${i === 0 ? "md:pr-8" : i === COLS.length - 1 ? "md:pl-8" : "md:px-8"}`}
          >
            <h3 className="text-base md:text-lg font-bold mb-3" style={{ fontFamily: DISPLAY_FONT, color: INK }}>
              {c.title}
            </h3>
            <p className="text-sm" style={{ fontFamily: BODY_FONT, color: "#5C5647" }}>
              {c.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
