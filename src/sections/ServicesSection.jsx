import { motion } from "framer-motion";
import { services } from "../data/portfolioData.js";
import { SectionHeading } from "../components/SectionHeading.jsx";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] },
  viewport: { once: true, margin: "-80px" },
});

export function ServicesSection() {
  return (
    <section id="services" style={{ padding: "clamp(60px, 10vh, 120px) clamp(16px, 5vw, 5vw)", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 50% at 50% 50%, rgba(255,176,102,0.04), transparent)", pointerEvents: "none" }} />
      <div style={{ maxWidth: 1120, margin: "0 auto" }}>
        <SectionHeading eyebrow="05 — What I Offer" align="center">
          <span className="gold-text">Services</span>
        </SectionHeading>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: 24 }}>
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              data-avatar-target
              {...fadeUp(index * 0.07)}
              whileHover={{ y: -8, scale: 1.01 }}
              transition={{ duration: 0.35 }}
              className="clay-panel"
              style={{ padding: "36px 32px", cursor: "default", transition: "box-shadow 0.4s ease" }}
            >
              <div
                style={{
                  fontSize: 28,
                  marginBottom: 20,
                  color: index % 2 === 0 ? "#D4AF37" : "#FFB066",
                  filter: `drop-shadow(0 0 12px ${index % 2 === 0 ? "rgba(212,175,55,0.45)" : "rgba(255,176,102,0.45)"})`,
                  animation: `float ${4 + index * 0.3}s ease-in-out infinite`,
                  display: "inline-block",
                }}
              >
                {service.icon}
              </div>
              <h3 style={{ fontFamily: "var(--font-body)", fontSize: 17, fontWeight: 600, marginBottom: 12, letterSpacing: "0.02em" }}>{service.title}</h3>
              <p style={{ color: "rgba(245,245,245,0.56)", fontSize: 16, lineHeight: 1.8, fontFamily: "var(--font-display)", fontWeight: 300, fontStyle: "italic" }}>{service.desc}</p>
              <div style={{ marginTop: 24, height: 1, background: "linear-gradient(90deg, rgba(255,176,102,0.4), transparent)" }} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
