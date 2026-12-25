import { Activity, ArrowUpRight, Braces, Check, Eye, GitBranch, Layers, ScanLine, Terminal } from "lucide-react";
import { projects } from "../data/portfolioData.js";
import { SectionHeading } from "../components/SectionHeading.jsx";

const interviewSignals = ["Speech analysis", "Behavioral signals", "Automated scoring"];
const waveform = [9, 15, 28, 14, 36, 46, 24, 61, 39, 18, 30, 52, 67, 38, 17, 36, 54, 28, 13, 31, 46, 20, 36, 17, 9];

function InterviewPreview() {
  return (
    <div className="interview-preview">
      <div className="preview-bar"><Activity size={15} /> Interview analysis</div>
      <div className="waveform">
        {waveform.map((height, index) => <i key={index} style={{ "--wave-height": `${height}%` }} />)}
      </div>
      <div className="signal-list">
        {interviewSignals.map((signal) => <span key={signal}><Check size={13} />{signal}</span>)}
      </div>
    </div>
  );
}

function EditorPreview() {
  return (
    <div className="mini-window">
      <div className="preview-bar"><Braces size={15} /> Shared workspace</div>
      <div className="editor-preview">
        <div className="editor-sidebar"><Terminal size={16} /><GitBranch size={16} /></div>
        <div className="editor-lines">
          <i /><i /><i /><i /><i />
        </div>
        <span className="editor-cursor" />
      </div>
    </div>
  );
}

function VisionPreview() {
  return (
    <div className="mini-window">
      <div className="preview-bar"><ScanLine size={15} /> Behavior tracking</div>
      <div className="vision-preview">
        <div className="vision-target"><Eye size={32} /></div>
        <span>Gaze tracking</span>
      </div>
    </div>
  );
}

function PipelinePreview() {
  return (
    <div className="mini-window">
      <div className="preview-bar"><Layers size={15} /> Deployment pipeline</div>
      <ol className="pipeline-preview">
        {["Build", "Test", "Deploy"].map((step) => <li key={step}><Check size={13} />{step}</li>)}
      </ol>
    </div>
  );
}

const previews = { "01": InterviewPreview, "02": EditorPreview, "03": VisionPreview, "04": PipelinePreview };

function ProjectCard({ project, featured }) {
  const Preview = previews[project.num];
  return (
    <article data-avatar-target className={`project-card${featured ? " project-card-featured" : ""}`} style={{ "--project-accent": project.color }}>
      <div className="project-art" aria-hidden="true">{Preview && <Preview />}</div>
      <div className="project-copy">
        <h3>{project.title}</h3>
        <p>{project.desc}</p>
        <ul className="project-highlights" aria-label="Project highlights">
          {project.highlights.map((highlight) => <li key={highlight}><Check size={14} aria-hidden="true" />{highlight}</li>)}
        </ul>
        <ul className="project-stack" aria-label="Technology stack">
          {project.stack.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
        {(project.demoUrl || project.githubUrl) && (
          <div className="project-links">
            {project.demoUrl && <a className="btn-gold" href={project.demoUrl}>Live demo <ArrowUpRight size={16} aria-hidden="true" /></a>}
            {project.githubUrl && <a className="btn-outline" href={project.githubUrl}>GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>}
          </div>
        )}
      </div>
    </article>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="portfolio-section">
      <div className="portfolio-container">
        <SectionHeading eyebrow="Selected Work">
          Featured <span className="gold-text">Projects</span>
        </SectionHeading>
        <div className="project-grid">
          {projects.map((project, index) => <ProjectCard key={project.num} project={project} featured={index === 0} />)}
        </div>
      </div>
    </section>
  );
}
