import { useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { heroStats } from "../data/portfolioData.js";
import { HeroBackdrop } from "../components/HeroBackdrop.jsx";
import { useSmoothScroll } from "../components/SmoothScrollProvider.jsx";

const description = [
  "Building scalable AI systems,",
  "real-time architectures,",
  "and premium digital experiences.",
];

export function HeroSection({ sceneReady }) {
  const { scrollTo } = useSmoothScroll();
  const { scrollY } = useScroll();
  const reduceMotion = useReducedMotion();
  const titleY = useTransform(scrollY, [0, 600], [0, -120]);
  const [showDetails, setShowDetails] = useState(() => window.scrollY > 40);

  useMotionValueEvent(scrollY, "change", (position) => setShowDetails(position > 40));

  return (
    <section id="hero" className="hero-section">
      <HeroBackdrop ready={sceneReady} />
      <motion.div className="hero-content" style={{ y: reduceMotion ? 0 : titleY }}>
        <p className="eyebrow hero-edition">Portfolio 2026</p>
        <h1 aria-label="Rupam Manna">
          {["RUPAM", "MANNA"].map((word, row) => (
            <span key={word} aria-hidden="true" className="hero-title-line">
              {[...word].map((letter, index) => (
                <span
                  key={index}
                  className={row ? "gold-text" : undefined}
                  style={{ "--letter-delay": `${row * 280 + index * 45}ms` }}
                >
                  {letter}
                </span>
              ))}
            </span>
          ))}
        </h1>
        <div className="hero-rule" aria-hidden="true" />
        <p className="hero-role">AI Systems Engineer</p>
        <button type="button" className="hero-scroll" onClick={() => scrollTo("#projects")}>
          Scroll
        </button>

        {showDetails && (
          <div className="hero-details">
            <p className="hero-summary">
              {description.map((line, index) => (
                <span key={line} style={{ "--line-delay": `${index * 520}ms` }}>{line}</span>
              ))}
            </p>
            <div className="hero-actions">
              <button type="button" className="btn-gold" onClick={() => scrollTo("#projects")}>View Projects</button>
              <button type="button" className="btn-outline" onClick={() => scrollTo("#contact")}>Contact Me</button>
            </div>
            <dl className="hero-stats">
              {heroStats.map(([value, label]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd className="gold-text">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </motion.div>
    </section>
  );
}
