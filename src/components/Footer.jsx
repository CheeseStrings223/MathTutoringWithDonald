import { INK, CHALK, BODY_FONT, MONO_FONT, DISPLAY_FONT, CONTACT_EMAIL } from "../theme";

export default function Footer() {
  return (
    <footer
      className="px-6 md:px-10 py-10 border-t"
      style={{ backgroundColor: INK, borderColor: "#2C271E" }}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <p className="font-bold text-base" style={{ fontFamily: DISPLAY_FONT, color: CHALK }}>
            Math Tutoring with Donald
          </p>
          <p className="text-xs mt-1" style={{ fontFamily: MONO_FONT, color: "#9E9787" }}>
            Waterloo &amp; the GTA · Online Everywhere · Grades 9–12 · 35+ Sessions Led
          </p>
        </div>

        <nav className="flex flex-wrap justify-center gap-6 text-xs" style={{ fontFamily: BODY_FONT, color: "#B8B2A2" }}>
          <a href="#credentials" className="hover:text-[#CBA35C] transition-colors">
            Credentials
          </a>
          <a href="#services" className="hover:text-[#CBA35C] transition-colors">
            Topics
          </a>
          <a href="#lab" className="hover:text-[#CBA35C] transition-colors">
            Math Lab
          </a>
          <a href="#details" className="hover:text-[#CBA35C] transition-colors">
            Estimator &amp; FAQ
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-[#CBA35C] transition-colors">
            Email
          </a>
        </nav>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="px-3.5 py-2 rounded-lg border text-xs font-semibold transition-colors cursor-pointer hover:border-[#CBA35C] hover:text-[#CBA35C]"
          style={{ borderColor: "#352F24", color: CHALK, fontFamily: MONO_FONT }}
        >
          ↑ Top
        </button>
      </div>
      <p
        className="text-center text-[11px] mt-8 pt-5 border-t"
        style={{ fontFamily: MONO_FONT, color: "#6F695B", borderColor: "#242018" }}
      >
        © {new Date().getFullYear()} Math Tutoring with Donald · Built for students to feel confident in math.
      </p>
    </footer>
  );
}
