import { BRICK, CHALK, DISPLAY_FONT, BODY_FONT, CONTACT_EMAIL } from "../theme";

export default function Contact() {
  return (
    <section id="contact" className="px-6 md:px-16 py-20" style={{ backgroundColor: BRICK }}>
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: DISPLAY_FONT, color: CHALK }}>
            Let's get in touch
          </h2>
          <p className="mt-3 text-sm max-w-sm" style={{ fontFamily: BODY_FONT, color: "#F6D9D2" }}>
            Reach out with any questions, or to book your first session.
          </p>
        </div>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="text-lg font-semibold underline underline-offset-4 hover:opacity-80 transition-opacity"
          style={{ fontFamily: BODY_FONT, color: CHALK }}
        >
          {CONTACT_EMAIL}
        </a>
      </div>
    </section>
  );
}
