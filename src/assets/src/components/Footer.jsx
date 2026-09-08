import { INK, BODY_FONT } from "../theme";

export default function Footer() {
  return (
    <footer className="px-6 md:px-16 py-6" style={{ backgroundColor: INK }}>
      <p className="text-xs text-center" style={{ fontFamily: BODY_FONT, color: "#7A7566" }}>
        Math Tutoring with Donald &middot; Waterloo &amp; the GTA
      </p>
    </footer>
  );
}
