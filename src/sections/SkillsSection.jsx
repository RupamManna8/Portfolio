import React from "react";
import { SectionHeading } from "../components/SectionHeading.jsx";
import SkillsGraph from "../components/SkillsGraph/SkillsGraph.jsx";

export function SkillsSection() {
  return (
    <section id="skills" style={{ padding: "clamp(60px, 10vh, 120px) 0", overflow: "hidden", position: "relative" }}>
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: "clamp(320px, 80vw, 640px)", height: "clamp(150px, 40vh, 300px)", borderRadius: "50%", background: "radial-gradient(ellipse, rgba(255,176,102,0.06), transparent 72%)", filter: "blur(64px)", pointerEvents: "none" }} />

      <div style={{ maxWidth: 1120, margin: "0 auto", padding: "0 clamp(16px, 5vw, 24px)" }}>
        <SectionHeading eyebrow="02 — Technical Arsenal" align="center">
          Skills &amp; <span className="gold-text">Technologies</span>
        </SectionHeading>

        {/* Premium Obsidian-inspired Skill Graph */}
        <SkillsGraph />
      </div>
    </section>
  );
}