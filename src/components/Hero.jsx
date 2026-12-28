import { useEffect, useRef, useState } from "react";
import Star from "./icons/Star";
import Button from "./Button";
import Portrait from "../assets/Portrait.png";
import {
  INK,
  PAPER,
  BRICK,
  GOLD,
  CHALK,
  DISPLAY_FONT,
  BODY_FONT,
  MONO_FONT,
} from "../theme";

const QUICK_LEVELS = ["Grade 9", "Grade 10", "Functions", "Calculus & Vectors"];

const FLOATING_SYMBOLS = [
  { text: "∫ f(x)dx", top: "14%", left: "5%", size: "text-sm", delay: "0s", rotate: "-8deg", rev: false },
  { text: "∑", top: "24%", left: "44%", size: "text-2xl", delay: "0.8s", rotate: "10deg", rev: true },
  { text: "π ≈ 3.14", bottom: "16%", left: "6%", size: "text-xs", delay: "0.4s", rotate: "-4deg", rev: true },
  { text: "Δy / Δx", top: "16%", right: "6%", size: "text-xs", delay: "1.1s", rotate: "6deg", rev: false },
  { text: "√x²", bottom: "20%", left: "43%", size: "text-base", delay: "1.5s", rotate: "-6deg", rev: false },
];

export default function Hero({ onPickTopic }) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hovering: false });
  const pointerRef = useRef({ x: 0.5, y: 0.5, active: false });
  const [activePill, setActivePill] = useState(3);

  // Rotate highlighted subject pill smoothly every few seconds
  useEffect(() => {
    const id = setInterval(() => {
      setActivePill((i) => (i + 1) % QUICK_LEVELS.length);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  // Live subtle mathematical curves canvas backdrop
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let t = 0;

    const resize = () => {
      const rect = section.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const px = pointerRef.current.x;
      const py = pointerRef.current.y;
      const ampBoost = pointerRef.current.active ? 16 : 0;

      // Soft radial spotlight following cursor
      if (pointerRef.current.active) {
        const grad = ctx.createRadialGradient(px * width, py * height, 10, px * width, py * height, 340);
        grad.addColorStop(0, "rgba(203, 163, 92, 0.09)");
        grad.addColorStop(0.5, "rgba(193, 57, 43, 0.04)");
        grad.addColorStop(1, "rgba(23, 20, 15, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      // Subtle axis crosshair
      const originX = width * 0.62;
      const originY = height * 0.56;
      ctx.save();
      ctx.strokeStyle = "rgba(250, 247, 239, 0.06)";
      ctx.lineWidth = 1;
      ctx.setLineDash([5, 6]);
      ctx.beginPath();
      ctx.moveTo(0, originY);
      ctx.lineTo(width, originY);
      ctx.moveTo(originX, 0);
      ctx.lineTo(originX, height);
      ctx.stroke();
      ctx.restore();

      // Sine wave 1 (brick red)
      ctx.beginPath();
      for (let x = 0; x <= width; x += 6) {
        const nx = x / width;
        const influence = Math.exp(-Math.pow((nx - px) * 3.5, 2)) * ampBoost;
        const y =
          originY +
          Math.sin(nx * Math.PI * 3.4 + t * 0.9) * (36 + influence) +
          Math.cos(nx * Math.PI * 1.5 - t * 0.4) * 14;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "rgba(193, 57, 43, 0.24)";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Sine wave 2 (gold dashed)
      ctx.save();
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      for (let x = 0; x <= width; x += 6) {
        const nx = x / width;
        const influence = Math.exp(-Math.pow((nx - px) * 4, 2)) * (ampBoost * 0.7);
        const y =
          originY +
          Math.cos(nx * Math.PI * 2.6 - t * 0.65) * (54 + influence) -
          18;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "rgba(203, 163, 92, 0.18)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();

      // Moving glowing sample dot along wave 1
      const sampleX = ((t * 48) % Math.max(width, 1));
      const snx = sampleX / Math.max(width, 1);
      const sampleY =
        originY +
        Math.sin(snx * Math.PI * 3.4 + t * 0.9) * 36 +
        Math.cos(snx * Math.PI * 1.5 - t * 0.4) * 14;
      ctx.beginPath();
      ctx.arc(sampleX, sampleY, 4, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(203, 163, 92, 0.75)";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(sampleX, sampleY, 10, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(203, 163, 92, 0.28)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      if (!prefersReduced) {
        t += 0.016;
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    resize();
    drawFrame();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const handleHeroMove = (e) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    pointerRef.current = {
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
      active: true,
    };
  };

  const handleCardMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 14,
      ry: (x - 0.5) * 16,
      gx: x * 100,
      gy: y * 100,
      hovering: true,
    });
  };

  const handleCardLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, hovering: false });
  };

  const mapPillToServiceId = (pill) => {
    if (pill === "Grade 9") return "grade-9";
    if (pill === "Grade 10") return "grade-10";
    if (pill === "Functions") return "functions";
    return "calculus";
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseMove={handleHeroMove}
      onMouseLeave={() => {
        pointerRef.current.active = false;
      }}
      className="relative overflow-hidden bg-chalk-grid pt-28 pb-16 md:pt-36 md:pb-24"
      style={{ backgroundColor: INK }}
    >
      {/* Interactive animated curves backdrop */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      {/* Warm atmospheric vignette */}
      <div
        aria-hidden="true"
        className="absolute -top-24 -left-24 w-96 h-96 rounded-full pointer-events-none blur-3xl opacity-20"
        style={{ background: `radial-gradient(circle, ${BRICK}, transparent 70%)` }}
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 right-0 w-[420px] h-[420px] rounded-full pointer-events-none blur-3xl opacity-15"
        style={{ background: `radial-gradient(circle, ${GOLD}, transparent 70%)` }}
      />

      {/* Floating decorative math annotations */}
      <div className="hidden lg:block pointer-events-none select-none" aria-hidden="true">
        {FLOATING_SYMBOLS.map((sym) => (
          <span
            key={sym.text}
            className={`absolute font-medium ${sym.size} ${sym.rev ? "animate-float-reverse" : "animate-float-slow"}`}
            style={{
              top: sym.top,
              bottom: sym.bottom,
              left: sym.left,
              right: sym.right,
              color: "rgba(250, 247, 239, 0.2)",
              fontFamily: MONO_FONT,
              animationDelay: sym.delay,
              "--r": sym.rotate,
            }}
          >
            {sym.text}
          </span>
        ))}
      </div>

      <Star
        className="absolute top-28 left-8 hidden xl:block animate-float-slow opacity-60"
        size={20}
        rotate={-8}
      />
      <Star
        className="absolute bottom-14 left-12 hidden xl:block animate-float-reverse opacity-40"
        size={15}
        color={GOLD}
        rotate={12}
      />

      <div className="max-w-6xl mx-auto px-6 md:px-10 relative z-10 grid md:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left: Copy & CTAs */}
        <div className="md:col-span-7">
          {/* Status badge */}
          <div
            className="animate-rise-in inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full border mb-7 max-w-full"
            style={{
              borderColor: "rgba(203, 163, 92, 0.35)",
              backgroundColor: "rgba(203, 163, 92, 0.08)",
              animationDelay: "40ms",
            }}
          >
            <span
              className="w-2 h-2 rounded-full animate-pulse-dot"
              style={{ backgroundColor: BRICK }}
            />
            <span
              className="text-[11px] sm:text-xs font-medium tracking-wide whitespace-nowrap"
              style={{ fontFamily: MONO_FONT, color: GOLD }}
            >
              UWaterloo Math · Waterloo, GTA &amp; Online
            </span>
          </div>

          <h1
            className="animate-rise-in leading-[0.94] tracking-tight"
            style={{ fontFamily: DISPLAY_FONT, animationDelay: "110ms" }}
          >
            <span
              className="block text-5xl sm:text-6xl lg:text-7xl xl:text-[5.25rem] font-bold -rotate-2 origin-left inline-block"
              style={{
                color: BRICK,
                textShadow: "4px 4px 0px rgba(0, 0, 0, 0.45)",
              }}
            >
              Math Tutoring
            </span>
            <span
              className="block text-3xl sm:text-4xl lg:text-5xl font-bold mt-3"
              style={{ color: GOLD }}
            >
              with Donald
            </span>
          </h1>

          <p
            className="animate-rise-in mt-7 max-w-lg text-base sm:text-lg leading-relaxed"
            style={{ fontFamily: BODY_FONT, color: "rgba(250, 247, 239, 0.86)", animationDelay: "190ms" }}
          >
            Building confidence, expanding knowledge, and making math make sense &mdash;
            for high school students in grades 9 through 12.
          </p>

          {/* Interactive quick level pills */}
          <div
            className="animate-rise-in mt-6 flex flex-wrap items-center gap-2"
            style={{ animationDelay: "250ms" }}
          >
            {QUICK_LEVELS.map((pill, idx) => {
              const active = idx === activePill;
              return (
                <button
                  key={pill}
                  type="button"
                  onMouseEnter={() => setActivePill(idx)}
                  onClick={() => {
                    setActivePill(idx);
                    if (onPickTopic) onPickTopic(mapPillToServiceId(pill));
                    const el = document.getElementById("services");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="px-3 py-1 rounded-full text-xs font-medium border transition-all duration-300 cursor-pointer"
                  style={{
                    fontFamily: MONO_FONT,
                    borderColor: active ? GOLD : "rgba(250,247,239,0.16)",
                    backgroundColor: active ? "rgba(203,163,92,0.16)" : "rgba(250,247,239,0.03)",
                    color: active ? GOLD : "rgba(250,247,239,0.7)",
                    transform: active ? "translateY(-1px)" : "none",
                  }}
                >
                  {pill}
                </button>
              );
            })}
          </div>

          <div
            className="animate-rise-in mt-9 flex flex-wrap items-center gap-4"
            style={{ animationDelay: "320ms" }}
          >
            <Button href="#contact" className="group">
              <span>Get in touch</span>
              <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
            </Button>
            <Button href="#lab" variant="outline" className="group">
              <span>Try the math lab</span>
              <span style={{ fontFamily: MONO_FONT, color: GOLD }}>f'(x)</span>
            </Button>
          </div>

          <p
            className="animate-rise-in mt-6 text-xs flex flex-wrap items-center gap-x-4 gap-y-1"
            style={{ fontFamily: MONO_FONT, color: "#D4CEBE", animationDelay: "380ms" }}
          >
            <span>$20–$30 / session</span>
            <span aria-hidden="true" style={{ color: GOLD }}>•</span>
            <span>35+ sessions led</span>
            <span aria-hidden="true" style={{ color: GOLD }}>•</span>
            <span>7 students taught</span>
            <span aria-hidden="true" style={{ color: GOLD }}>•</span>
            <span>In-person &amp; online</span>
          </p>
        </div>

        {/* Right: 3D Tilt Framed Portrait Card */}
        <div
          className="md:col-span-5 flex justify-center md:justify-end animate-rise-in"
          style={{ animationDelay: "220ms" }}
        >
          <div
            className="relative w-full max-w-[330px] sm:max-w-[355px]"
            style={{ perspective: "1000px" }}
          >
            {/* Offset decorative backplate */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-2xl translate-x-4 translate-y-4 -rotate-2 border"
              style={{
                backgroundColor: "rgba(193, 57, 43, 0.18)",
                borderColor: "rgba(203, 163, 92, 0.45)",
              }}
            />

            {/* Interactive 3D Polaroid/Editorial Card */}
            <div
              onMouseMove={handleCardMove}
              onMouseLeave={handleCardLeave}
              className="relative rounded-2xl p-3 pb-5 border transition-transform duration-200 ease-out select-none"
              style={{
                backgroundColor: PAPER,
                borderColor: "#D8CFB8",
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) rotate(${
                  tilt.hovering ? 0 : 1.5
                }deg)`,
                boxShadow: tilt.hovering
                  ? "0 28px 60px -15px rgba(0,0,0,0.65)"
                  : "0 20px 45px -15px rgba(0,0,0,0.55)",
                transformStyle: "preserve-3d",
              }}
            >
              {/* Photo frame with tailored crop so Donald is front and center */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#2A241B]">
                <img
                  src={Portrait}
                  alt="Donald, University of Waterloo Mathematics undergraduate and math tutor"
                  className="w-full h-full object-cover transition-transform duration-500"
                  style={{
                    objectPosition: "50% 28%",
                    transform: tilt.hovering ? "scale(1.06)" : "scale(1.03)",
                    filter: "contrast(1.04) saturate(0.88) sepia(0.06)",
                  }}
                />
                {/* Subtle bottom gradient for editorial polish */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-24 pointer-events-none"
                  style={{
                    background: "linear-gradient(to top, rgba(23,20,15,0.62), transparent)",
                  }}
                />
                {/* Cursor spotlight glare */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none transition-opacity duration-200"
                  style={{
                    opacity: tilt.hovering ? 0.28 : 0,
                    background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.9), transparent 55%)`,
                  }}
                />
                {/* Bottom-left tag inside photo */}
                <div className="absolute bottom-3 left-3 flex items-center gap-2 px-2.5 py-1 rounded-md backdrop-blur-sm" style={{ backgroundColor: "rgba(23,20,15,0.75)" }}>
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: GOLD }} />
                  <span className="text-[11px] font-medium" style={{ fontFamily: MONO_FONT, color: CHALK }}>
                    Donald · BMath Student
                  </span>
                </div>
              </div>

              {/* Caption footer strip like an archival card */}
              <div className="mt-3 px-1 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold leading-tight" style={{ fontFamily: DISPLAY_FONT, color: INK }}>
                    University of Waterloo
                  </p>
                  <p className="text-[11px]" style={{ fontFamily: MONO_FONT, color: "#5C5647" }}>
                    Mathematics Undergrad
                  </p>
                </div>
                <span
                  className="px-2 py-1 rounded text-[11px] font-bold"
                  style={{ backgroundColor: INK, color: GOLD, fontFamily: MONO_FONT }}
                >
                  Gr 9–12
                </span>
              </div>

              {/* Floating badge: 99 Calc */}
              <div
                className="hidden sm:flex items-center gap-2 absolute -left-8 top-10 px-3 py-2 rounded-xl border shadow-lg animate-float-slow"
                style={{
                  backgroundColor: INK,
                  borderColor: GOLD,
                  "--r": "-4deg",
                }}
              >
                <span className="text-lg font-bold leading-none" style={{ fontFamily: DISPLAY_FONT, color: BRICK }}>
                  99
                </span>
                <div className="leading-tight">
                  <p className="text-[10px] font-semibold" style={{ color: CHALK, fontFamily: BODY_FONT }}>
                    Calculus
                  </p>
                  <p className="text-[9px]" style={{ color: GOLD, fontFamily: MONO_FONT }}>
                    &amp; Vectors
                  </p>
                </div>
              </div>

              {/* Floating badge: Top 10% CCC */}
              <div
                className="hidden sm:flex items-center gap-2 absolute -right-7 bottom-24 px-3 py-2 rounded-xl border shadow-lg animate-float-reverse"
                style={{
                  backgroundColor: BRICK,
                  borderColor: "#E48D82",
                  "--r": "3deg",
                }}
              >
                <div className="leading-tight text-right">
                  <p className="text-xs font-bold" style={{ color: CHALK, fontFamily: DISPLAY_FONT }}>
                    Top 10%
                  </p>
                  <p className="text-[9px]" style={{ color: "#FAD8D3", fontFamily: MONO_FONT }}>
                    2024 CCC
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
