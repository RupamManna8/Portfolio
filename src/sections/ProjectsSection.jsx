import { useState } from "react";
import { motion } from "framer-motion";
import { projects } from "../data/portfolioData.js";
import { SectionHeading } from "../components/SectionHeading.jsx";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] },
  viewport: { once: true, margin: "-80px" },
});

function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false);
  const even = index % 2 === 0;
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  return (
    <motion.div
      {...fadeUp(index * 0.1)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ display: "flex", flexDirection: isMobile ? "row" : (even ? "row" : "row-reverse"), gap: 40, alignItems: "center", marginBottom: 80, flexWrap: "wrap" }}
    >
      <motion.div
        animate={{ rotateY: hovered ? (even ? 4 : -4) : 0, rotateX: hovered ? -2 : 0, scale: hovered ? 1.02 : 1 }}
        transition={{ duration: 0.5 }}
        style={{
          flex: "0 0 clamp(260px, 45%, 480px)",
          height: 300,
          borderRadius: 24,
          background: "linear-gradient(135deg, rgba(24,18,11,0.96), rgba(42,30,14,0.9))",
          border: `1px solid ${project.color}2f`,
          boxShadow: hovered ? `0 30px 80px rgba(0,0,0,0.58), 0 0 60px ${project.color}18` : "0 20px 60px rgba(0,0,0,0.38)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
          transition: "box-shadow 0.45s ease",
        }}
      >
        <div style={{ position: "absolute", inset: 0, backgroundImage: `radial-gradient(${project.color}15 1px, transparent 1px)`, backgroundSize: "28px 28px" }} />
        <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 50% 50%, ${project.color}10, transparent 70%)` }} />
        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 120, fontWeight: 300, color: `${project.color}12`, userSelect: "none", lineHeight: 1 }}>{project.num}</div>
        <div style={{ position: "absolute", bottom: 20, right: 20, background: "rgba(5,5,5,0.82)", border: `1px solid ${project.color}30`, borderRadius: 999, padding: "6px 16px", fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: project.color, letterSpacing: "0.1em" }}>
          {project.highlights[0]}
        </div>
      </motion.div>

      <div style={{ flex: 1, minWidth: 240 }}>
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: project.color, letterSpacing: "0.2em", marginBottom: 12, opacity: 0.72 }}>PROJECT {project.num}</div>
        <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(24px, 3vw, 38px)", fontWeight: 400, lineHeight: 1.1, marginBottom: 16 }}>{project.title}</h3>
        <p style={{ color: "rgba(245,245,245,0.54)", fontFamily: "'Cormorant Garamond', serif", fontSize: 17, fontWeight: 300, fontStyle: "italic", lineHeight: 1.8, marginBottom: 24 }}>{project.desc}</p>

        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 24 }}>
          {project.stack.map((stackItem) => (
            <span key={stackItem} className="soft-chip" style={{ padding: "4px 14px", fontSize: 11, fontFamily: "'JetBrains Mono', monospace" }}>{stackItem}</span>
          ))}
        </div>

        <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 8, marginBottom: 28 }}>
          {project.highlights.map((highlight) => (
            <li key={highlight} style={{ display: "flex", alignItems: "center", gap: 10, color: "rgba(245,245,245,0.68)", fontSize: 13 }}>
              <div style={{ width: 4, height: 4, borderRadius: "50%", background: project.color, flexShrink: 0 }} />
              {highlight}
            </li>
          ))}
        </ul>

        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          <button className="btn-gold" style={{ fontSize: 11, padding: "10px 24px" }}>Live Demo</button>
          <button className="btn-outline" style={{ fontSize: 11, padding: "10px 24px" }}>GitHub</button>
        </div>
      </div>
    </motion.div>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" style={{ padding: "120px 5vw" }}>
      <div style={{ maxWidth: 1120, margin: "0 auto" }}>
        <SectionHeading eyebrow="04 — Selected Work">
          Featured <span className="gold-text">Projects</span>
        </SectionHeading>

        {projects.map((project, index) => (
          <ProjectCard key={project.num} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}