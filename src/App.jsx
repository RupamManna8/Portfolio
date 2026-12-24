import { MotionConfig } from "framer-motion";
import { useCallback, useState } from "react";
import { GlobalStyles } from "./components/GlobalStyles.jsx";
import { Loader } from "./components/Loader.jsx";
import { Navbar, ScrollProgress } from "./components/PageChrome.jsx";
import { SmoothScrollProvider } from "./components/SmoothScrollProvider.jsx";
import { ContactSection } from "./sections/ContactSection.jsx";
import { ExperienceSection } from "./sections/ExperienceSection.jsx";
import { FooterSection } from "./sections/FooterSection.jsx";
import { HeroSection } from "./sections/HeroSection.jsx";
import { ProjectsSection } from "./sections/ProjectsSection.jsx";
import { ServicesSection } from "./sections/ServicesSection.jsx";
import { SkillsSection } from "./sections/SkillsSection.jsx";

export default function App() {
  const [introComplete, setIntroComplete] = useState(false);
  const finishIntro = useCallback(() => setIntroComplete(true), []);

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        {!introComplete && <Loader onComplete={finishIntro} />}
        <GlobalStyles />

        <ScrollProgress />
        <div id="navbar-placeholder"
          style={{
            position: "fixed",
            top: 16,
            left: 0,
            width: "100%",
            minWidth: "100%",
            height: "200px",
            display: "flex",
            justifyContent: "center",
            zIndex: 9999,
            pointerEvents: "none",
          }}
        >
          <div style={{ pointerEvents: "auto" }}>
            <Navbar />
          </div>
        </div>

        <main>
          <HeroSection sceneReady={introComplete} />
          <div style={{ height: 1, background: "linear-gradient(90deg, transparent, rgba(255,176,102,0.18), transparent)", margin: "0 clamp(16px, 5vw, 5vw)" }} />
          <SkillsSection />
          <div style={{ height: 1, background: "linear-gradient(90deg, transparent, rgba(255,176,102,0.18), transparent)", margin: "0 clamp(16px, 5vw, 5vw)" }} />
          <ExperienceSection />
          <div style={{ height: 1, background: "linear-gradient(90deg, transparent, rgba(255,176,102,0.18), transparent)", margin: "0 clamp(16px, 5vw, 5vw)" }} />
          <ProjectsSection />
          <div style={{ height: 1, background: "linear-gradient(90deg, transparent, rgba(255,176,102,0.18), transparent)", margin: "0 clamp(16px, 5vw, 5vw)" }} />
          <ServicesSection />
          <div style={{ height: 1, background: "linear-gradient(90deg, transparent, rgba(255,176,102,0.18), transparent)", margin: "0 clamp(16px, 5vw, 5vw)" }} />
          <ContactSection />
        </main>

        <FooterSection />
      </SmoothScrollProvider>
    </MotionConfig>
  );
}
