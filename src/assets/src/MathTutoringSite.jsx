import { useEffect } from "react";
import { INK } from "./theme";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import CredentialStrip from "./components/CredentialStrip";
import Services from "./components/Services";
import Details from "./components/Details";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function MathTutoringSite() {
  useEffect(() => {
    const prev = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = prev;
    };
  }, []);

  return (
    <div className="w-full min-h-screen" style={{ backgroundColor: INK }}>
      <Nav />
      <Hero />
      <CredentialStrip />
      <Services />
      <Details />
      <Contact />
      <Footer />
    </div>
  );
}
