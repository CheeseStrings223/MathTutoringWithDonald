import { useEffect, useState } from "react";
import Button from "./Button";
import { INK, BRICK, GOLD, CHALK, DISPLAY_FONT, BODY_FONT, MONO_FONT } from "../theme";

const NAV_LINKS = [
  { href: "#credentials", id: "credentials", label: "Credentials" },
  { href: "#services", id: "services", label: "Topics" },
  { href: "#lab", id: "lab", label: "Math Lab" },
  { href: "#details", id: "details", label: "Pricing & FAQ" },
  { href: "#contact", id: "contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y < 180) {
        setActiveId("");
      }
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 180) {
          setActiveId("");
          return;
        }
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled || menuOpen ? "rgba(23, 20, 15, 0.9)" : "rgba(23, 20, 15, 0.15)",
        backdropFilter: scrolled || menuOpen ? "blur(12px)" : "none",
        WebkitBackdropFilter: scrolled || menuOpen ? "blur(12px)" : "none",
        borderBottom: scrolled || menuOpen ? "1px solid rgba(203, 163, 92, 0.2)" : "1px solid transparent",
      }}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 md:px-10 py-4">
        <a
          href="#top"
          className="flex items-center gap-2.5 group focus-visible:outline-2 focus-visible:outline-offset-4 rounded"
          style={{ outlineColor: GOLD }}
          onClick={() => setMenuOpen(false)}
        >
          <span
            className="w-8 h-8 rounded-md flex items-center justify-center font-bold text-sm transition-transform duration-200 group-hover:-rotate-6"
            style={{ backgroundColor: BRICK, color: CHALK, fontFamily: MONO_FONT }}
            aria-hidden="true"
          >
            ∫
          </span>
          <span
            style={{ fontFamily: DISPLAY_FONT, color: CHALK }}
            className="text-base sm:text-lg font-bold tracking-tight"
          >
            Get Tutored By Donald
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-7" style={{ fontFamily: BODY_FONT }}>
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className="relative text-sm font-medium transition-colors duration-200 py-1 hover:text-[#FAF7EF]"
                style={{ color: isActive ? GOLD : "rgba(250, 247, 239, 0.78)" }}
              >
                {link.label}
                <span
                  className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full transition-all duration-300"
                  style={{
                    backgroundColor: BRICK,
                    transform: isActive ? "scaleX(1)" : "scaleX(0)",
                    opacity: isActive ? 1 : 0,
                    transformOrigin: "left",
                  }}
                />
              </a>
            );
          })}
          <Button href="#contact" size="compact">
            Book a session
          </Button>
        </nav>

        <div className="flex lg:hidden items-center gap-3">
          <Button href="#contact" size="compact" className="hidden sm:inline-flex">
            Book
          </Button>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            className="relative w-10 h-10 rounded-md flex items-center justify-center border transition-colors cursor-pointer"
            style={{
              borderColor: menuOpen ? GOLD : "rgba(250,247,239,0.22)",
              backgroundColor: menuOpen ? "rgba(203,163,92,0.12)" : "transparent",
            }}
          >
            <span
              className="absolute w-5 h-[2px] rounded-full transition-transform duration-200"
              style={{
                backgroundColor: CHALK,
                transform: menuOpen ? "rotate(45deg)" : "translateY(-6px)",
              }}
            />
            <span
              className="absolute w-5 h-[2px] rounded-full transition-opacity duration-200"
              style={{ backgroundColor: CHALK, opacity: menuOpen ? 0 : 1 }}
            />
            <span
              className="absolute w-5 h-[2px] rounded-full transition-transform duration-200"
              style={{
                backgroundColor: CHALK,
                transform: menuOpen ? "rotate(-45deg)" : "translateY(6px)",
              }}
            />
          </button>
        </div>
      </div>

      {/* Scroll progress indicator */}
      <div className="h-[2px] w-full bg-transparent overflow-hidden">
        <div
          className="h-full transition-[width] duration-75"
          style={{
            width: `${progress}%`,
            background: `linear-gradient(90deg, ${BRICK}, ${GOLD})`,
          }}
        />
      </div>

      {/* Mobile drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
        style={{ backgroundColor: INK, borderTop: menuOpen ? "1px solid rgba(250,247,239,0.08)" : "none" }}
      >
        <div className="px-6 py-4 flex flex-col gap-1" style={{ fontFamily: BODY_FONT }}>
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="py-3 px-3 rounded-md text-sm font-medium flex items-center justify-between transition-colors hover:bg-white/5"
              style={{ color: activeId === link.id ? GOLD : CHALK }}
            >
              <span>{link.label}</span>
              <span style={{ color: GOLD, fontFamily: MONO_FONT }}>→</span>
            </a>
          ))}
          <div className="pt-2 pb-1">
            <Button href="#contact" onClick={() => setMenuOpen(false)} className="w-full">
              Book a session
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
