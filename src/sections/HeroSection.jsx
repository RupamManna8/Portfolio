import { useEffect, useMemo, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { heroStats } from "../data/portfolioData.js";
import { useSmoothScroll } from "../components/SmoothScrollProvider.jsx";
import HeroExperience from "../components/models/hero_models/HeroExperience";

// Remove unused Particles component from hero-specific imports
// Already imported at top

function Particles({ count = 28 }) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, index) => ({
        id: index,
        left: `${Math.random() * 100}%`,
        size: Math.random() * 4 + 2,
        dur: `${Math.random() * 6 + 4}s`,
        delay: `${Math.random() * 8}s`,
        bottom: `${Math.random() * 30}%`,
      })),
    [count]
  );

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="particle"
          style={{
            left: particle.left,
            bottom: particle.bottom,
            width: particle.size,
            height: particle.size,
            ["--dur"]: particle.dur,
            ["--delay"]: particle.delay,
          }}
        />
      ))}
    </div>
  );
}

export function HeroSection() {
  const { scrollTo } = useSmoothScroll();
  const { scrollY } = useScroll();
  const titleY = useTransform(scrollY, [0, 600], [0, -120]);
  const orbY = useTransform(scrollY, [0, 600], [0, 80]);
  const typeText = "Building scalable AI systems,\nreal-time architectures,\nand premium digital experiences.";
  const [typedDescription, setTypedDescription] = useState("");
  const [showDetails, setShowDetails] = useState(false);


  useEffect(() => {
    const updateDetailsVisibility = (latestScrollY) => {
      setShowDetails(latestScrollY > 40);
    };

    updateDetailsVisibility(scrollY.get());
    const unsubscribe = scrollY.on("change", updateDetailsVisibility);

    return () => unsubscribe();
  }, [scrollY]);

  useEffect(() => {
    if (!showDetails) {
      setTypedDescription("");
      return undefined;
    }

    let index = 0;
    setTypedDescription("");

    const timer = window.setInterval(() => {
      index += 1;
      setTypedDescription(typeText.slice(0, index));

      if (index >= typeText.length) {
        window.clearInterval(timer);
      }
    }, 28);

    return () => window.clearInterval(timer);
  }, [showDetails, typeText]);

  return (
    <section id="hero" style={{ minHeight: "100vh", position: "relative", overflow: "hidden" }}>
      {/* Full-screen canvas background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          zIndex: 1,
        }}
      >
        <HeroExperience />
      </div>

      {/* Centered text content overlay */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh", position: "relative", zIndex: 2, padding: "0 clamp(16px, 5vw, 80px)", paddingTop: "clamp(80px, 10vh, 120px)", pointerEvents: "none" }}>
        <motion.div style={{ y: titleY, flex: "1 1 500px", minWidth: 300, maxWidth: 680, textAlign: "center", marginTop: 80, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="eyebrow"
            style={{ marginBottom: 20 }}
          >
            Portfolio 2026
          </motion.div>

          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.95 }}
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(56px, 8vw, 112px)",
              fontWeight: 300,
              lineHeight: 0.94,
              letterSpacing: "-0.03em",
              marginBottom: 12,
            }}
          >
            {"RUPAM".split("").map((character, index) => (
              <motion.span
                key={`rupam-${index}`}
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 1.05 + index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                style={{ display: "inline-block" }}
              >
                {character}
              </motion.span>
            ))}
            <br />
            {"MANNA".split("").map((character, index) => (
              <motion.span
                key={`manna-${index}`}
                className="gold-text"
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 1.35 + index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                style={{ display: "inline-block" }}
              >
                {character}
              </motion.span>
            ))}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.8, delay: 1.8, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "center", height: 1, background: "linear-gradient(90deg, #D4AF37, #FFB066, transparent)", width: "62%", marginBottom: 20, margin: "0 auto 20px" }}
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.95 }}
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 600,
              fontSize: "clamp(14px, 1.5vw, 18px)",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "rgba(245,245,245,0.52)",
              marginBottom: 16,
            }}
          >
            AI Systems Engineer
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 2.15 }}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 10,
              marginBottom: 28,
            }}
          >
            <button
              onClick={() => scrollTo("#projects")}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "rgba(245,245,245,0.5)",
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 10,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                padding: 0,
                pointerEvents: "auto",
              }}
            >
              Scroll
            </button>
            <div style={{ width: 1, height: 40, background: "linear-gradient(180deg, #D4AF37, transparent)" }} />
          </motion.div>

          {showDetails ? (
            <>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(16px, 1.8vw, 20px)",
                  fontWeight: 300,
                  fontStyle: "italic",
                  color: "rgba(245,245,245,0.6)",
                  lineHeight: 1.72,
                  maxWidth: 560,
                  minHeight: 112,
                  whiteSpace: "pre-line",
                  marginBottom: 40,
                }}
              >
                {typedDescription}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.25 }}
                style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center" }}
              >
                <button className="btn-gold" style={{ pointerEvents: "auto" }} onClick={() => scrollTo("#projects")}>View Projects</button>
                <button className="btn-outline" style={{ pointerEvents: "auto" }} onClick={() => scrollTo("#contact")}>Contact Me</button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.55, duration: 0.8 }}
                style={{ display: "flex", gap: 36, marginTop: 56, flexWrap: "wrap", justifyContent: "center" }}
              >
                {heroStats.map(([value, label]) => (
                  <div key={label}>
                    <div style={{ fontSize: "clamp(24px, 3vw, 36px)", fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}>
                      <span className="gold-text">{value}</span>
                    </div>
                    <div style={{ fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(245,245,245,0.42)", fontFamily: "'Syne', sans-serif" }}>{label}</div>
                  </div>
                ))}
              </motion.div>
            </>
          ) : null}
        </motion.div>

      </div>

    </section>
  );
}