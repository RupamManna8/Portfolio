import { SectionHeading } from "../components/SectionHeading.jsx";
import SkillsGraph from "../components/SkillsGraph/SkillsGraph.jsx";

export function SkillsSection() {
  return (
    <section id="skills" className="portfolio-section opening-skills">
      <div className="portfolio-container">
        <SectionHeading eyebrow="Technical Arsenal" align="center">
          Skills &amp; <span className="gold-text">Technologies</span>
        </SectionHeading>
        <SkillsGraph />
      </div>
    </section>
  );
}
