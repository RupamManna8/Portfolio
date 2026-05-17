import { motion } from "framer-motion";
import { experiences } from "../data/portfolioData.js";
import { SectionHeading } from "../components/SectionHeading.jsx";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] },
  viewport: { once: true, margin: "-80px" },
});

export function ExperienceSection() {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  
  return (
    <section id="experience" style={{ padding: "clamp(60px, 10vh, 120px) clamp(16px, 5vw, 5vw)", position: "relative" }}>
      <div style={{ maxWidth: 920, margin: "0 auto" }}>
        <SectionHeading eyebrow="03 — Career Path">
          <span className="gold-text">Experience</span>
        </SectionHeading>

        <div style={{ position: "relative" }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: 1, height: "100%", background: "linear-gradient(180deg, transparent, rgba(255,176,102,0.42), transparent)", zIndex: 0 }} />

          {experiences.map((experience, index) => (
            <motion.div key={experience.year} {...fadeUp(index * 0.12)} style={{ paddingLeft: isMobile ? 24 : 40, marginBottom: isMobile ? 40 : 60, position: "relative" }}>
              <motion.div
                whileInView={{ scale: [0, 1.2, 1] }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                style={{
                  position: "absolute",
                  left: isMobile ? -6 : -7,
                  top: 16,
                  width: 15,
                  height: 15,
                  borderRadius: "50%",
                  background: "#FFB066",
                  boxShadow: "0 0 20px rgba(255,176,102,0.85)",
                }}
              />

              <div className="clay-panel" style={{ padding: isMobile ? "20px 16px" : "28px 32px", borderRadius: 20 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10, flexWrap: "wrap", gap: 10, flexDirection: isMobile ? "column" : "row" }}>
                  <div>
                    <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: isMobile ? 20 : 26, fontWeight: 400 }}>{experience.role}</h3>
                    <p style={{ color: "#FFB066", fontFamily: "'JetBrains Mono', monospace", fontSize: 11, marginTop: 4 }}>{experience.company}</p>
                  </div>
                  <div style={{ textAlign: isMobile ? "left" : "right" }}>
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "rgba(245,245,245,0.42)", letterSpacing: "0.1em" }}>{experience.year}</div>
                    <div style={{ marginTop: 6, background: "rgba(255,176,102,0.1)", border: "1px solid rgba(255,176,102,0.2)", borderRadius: 999, padding: "3px 12px", fontSize: 9, color: "#FFB066", letterSpacing: "0.1em", textTransform: "uppercase", display: "inline-block" }}>{experience.type}</div>
                  </div>
                </div>
                <p style={{ color: "rgba(245,245,245,0.58)", fontSize: isMobile ? 14 : 16, lineHeight: 1.82, marginBottom: 18, fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontStyle: "italic" }}>{experience.desc}</p>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {experience.stack.map((stackItem) => (
                    <span key={stackItem} className="soft-chip" style={{ padding: "4px 12px", fontSize: 10, fontFamily: "'JetBrains Mono', monospace" }}>
                      {stackItem}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}