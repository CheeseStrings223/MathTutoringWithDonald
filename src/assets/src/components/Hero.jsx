import Star from "./icons/Star";
import Button from "./Button";
import Portrait from "../assets/Portrait.png";
import { INK, BRICK, GOLD, CHALK, DISPLAY_FONT, BODY_FONT, CONTACT_EMAIL } from "../theme";

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden px-6 md:px-16 pt-16 pb-0 md:pt-20 md:min-h-[600px]"
      style={{ backgroundColor: INK }}
    >
      <Star className="absolute top-10 left-8 hidden md:block" size={22} rotate={-8} />
      <Star className="absolute top-28 left-24 hidden md:block" size={14} rotate={12} />
      <Star className="absolute bottom-16 left-10 hidden md:block" size={18} rotate={4} />

      <div className="max-w-6xl mx-auto relative">

        <div className="relative z-10 md:w-[55%] pb-10 md:pb-24">
          <h1 className="inline-block -rotate-3 leading-[0.95]" style={{ fontFamily: DISPLAY_FONT }}>
            <span className="block text-4xl sm:text-5xl md:text-7xl font-bold" style={{ color: BRICK }}>
              Math Tutoring
            </span>
            <span className="block text-2xl sm:text-3xl md:text-5xl font-bold mt-2" style={{ color: GOLD }}>
              with Donald
            </span>
          </h1>

          <p className="mt-8 max-w-md text-base md:text-lg" style={{ fontFamily: BODY_FONT, color: CHALK }}>
            Building confidence, expanding knowledge, and making math make sense &mdash;
            for any student in grades K through 12.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button href={`mailto:${CONTACT_EMAIL}`}>Get in touch</Button>
            <Button href="#services" variant="outline">
              See what's covered
            </Button>
          </div>
        </div>

    
        <div className="relative mx-auto w-56 h-72 sm:w-64 sm:h-80 md:absolute md:right-0 md:bottom-0 md:mx-0 md:w-[320px] md:h-[440px] lg:w-[380px] lg:h-[520px] flex items-end justify-center">
          <img src={Portrait} alt="Donald" className="w-full h-full object-contain object-bottom" />
        </div>
      </div>
    </section>
  );
}
