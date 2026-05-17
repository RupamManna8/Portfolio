import { motion } from "framer-motion";
import { skillRows } from "../data/portfolioData.js";
import { SectionHeading } from "../components/SectionHeading.jsx";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] },
  viewport: { once: true, margin: "-80px" },
});

function SkillPill({ name }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -3 }}
      className="glass-panel"
      style={{ padding: "10px clamp(12px, 3vw, 20px)", display: "flex", alignItems: "center", gap: 10, flexShrink: 0, cursor: "default", borderRadius: 999, margin: "0 clamp(4px, 2vw, 8px)" }}
    >
      <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#FFB066", boxShadow: "0 0 10px rgba(255,176,102,0.8)" }} />
      <span style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(11px, 2vw, 13px)", fontWeight: 500, letterSpacing: "0.06em", whiteSpace: "nowrap" }}>{name}</span>
    </motion.div>
  );
}

export function SkillsSection() {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  
  return (
    <section id="skills" style={{ padding: "clamp(60px, 10vh, 120px) 0", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: "clamp(320px, 80vw, 640px)", height: "clamp(150px, 40vh, 300px)", borderRadius: "50%", background: "radial-gradient(ellipse, rgba(255,176,102,0.06), transparent 72%)", filter: "blur(64px)", pointerEvents: "none" }} />

      <div style={{ padding: "0 clamp(16px, 5vw, 24px)" }}>
        <SectionHeading eyebrow="02 — Technical Arsenal" align="center">
          Skills &amp; <span className="gold-text">Technologies</span>
        </SectionHeading>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "clamp(12px, 3vw, 20px)" }}>
        {skillRows.map((row, rowIndex) => (
          <div key={row.label} style={{ display: "flex", alignItems: "center", gap: 0, overflow: "hidden" }}>
            <div style={{ width: isMobile ? 80 : 110, paddingLeft: isMobile ? 16 : 24, flexShrink: 0 }}>
              <span className="eyebrow" style={{ color: "rgba(255,176,102,0.55)", letterSpacing: "0.15em", fontSize: isMobile ? 10 : 12 }}>{row.label}</span>
            </div>
            <div style={{ flex: 1, overflow: "hidden" }}>
              <div className="marquee-track" style={{ animationDirection: rowIndex % 2 ? "reverse" : "normal" }}>
                {[...row.skills, ...row.skills].map((skill, skillIndex) => (
                  <SkillPill key={`${skill}-${skillIndex}`} name={skill} />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}