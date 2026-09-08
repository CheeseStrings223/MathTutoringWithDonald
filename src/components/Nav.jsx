import Button from "./Button";
import { INK, CHALK, DISPLAY_FONT, BODY_FONT, CONTACT_EMAIL } from "../theme";

export default function Nav() {
  return (
    <header className="w-full flex items-center justify-between px-6 md:px-16 py-5" style={{ backgroundColor: INK }}>
      <span style={{ fontFamily: DISPLAY_FONT, color: CHALK }} className="text-lg font-bold tracking-tight">
        Donald &mdash; Math Tutor
      </span>
      <nav className="hidden md:flex items-center gap-8" style={{ fontFamily: BODY_FONT }}>
        <a href="#services" className="text-sm hover:opacity-70 transition-opacity" style={{ color: CHALK }}>
          Services
        </a>
        <a href="#credentials" className="text-sm hover:opacity-70 transition-opacity" style={{ color: CHALK }}>
          Credentials
        </a>
        <a href="#contact" className="text-sm hover:opacity-70 transition-opacity" style={{ color: CHALK }}>
          Contact
        </a>
        <Button href={`mailto:${CONTACT_EMAIL}`} size="compact">
          Book a session
        </Button>
      </nav>
      <Button href={`mailto:${CONTACT_EMAIL}`} size="compact" className="md:hidden">
        Book
      </Button>
    </header>
  );
}
