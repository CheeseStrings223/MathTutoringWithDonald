import { useEffect, useState } from "react";
import { INK } from "./theme";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import CredentialStrip from "./components/CredentialStrip";
import Services from "./components/Services";
import MathLab from "./components/MathLab";
import Details from "./components/Details";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function MathTutoringSite() {
  const [selectedServiceId, setSelectedServiceId] = useState("calculus");
  const [inquiry, setInquiry] = useState({
    name: "",
    level: "Calculus and vectors",
    format: "Online",
    goal: "",
  });

  useEffect(() => {
    const prev = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = prev;
    };
  }, []);

  const scrollToContact = (prefill) => {
    setInquiry((prev) => ({ ...prev, ...prefill }));
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="w-full min-h-screen" style={{ backgroundColor: INK }}>
      <Nav />
      <main>
        <Hero onPickTopic={setSelectedServiceId} />
        <CredentialStrip />
        <Services
          selectedId={selectedServiceId}
          onSelectId={setSelectedServiceId}
          onAskAboutTopic={(topicLabel) =>
            scrollToContact({
              level: topicLabel,
              goal: `Looking for help with ${topicLabel.toLowerCase()}.`,
            })
          }
        />
        <MathLab />
        <Details
          onUsePlan={({ level, format, sessionsPerWeek }) =>
            scrollToContact({
              level,
              format,
              goal: `Interested in around ${sessionsPerWeek} session${
                sessionsPerWeek > 1 ? "s" : ""
              } per week for ${level}.`,
            })
          }
        />
        <Contact inquiry={inquiry} onChangeInquiry={setInquiry} />
      </main>
      <Footer />
    </div>
  );
}
