export const C = {
  black: "#050505",
  gold: "#D4AF37",
  goldLight: "#F0CC5A",
  goldDark: "#A08A20",
  orange: "#FFB066",
  white: "#F5F5F5",
  dim: "rgba(212,175,55,0.08)",
  glassBg: "rgba(10,8,4,0.55)",
  glassStroke: "rgba(212,175,55,0.18)",
};

export const navLinks = [
  { label: "Skills", id: "skills" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Services", id: "services" },
  { label: "Contact", id: "contact" },
];

export const heroStats = [
  ["3+", "Years"],
  ["40+", "Projects"],
  ["15+", "Technologies"],
];

export const skillRows = [
  { label: "Frontend", skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Three.js", "GraphQL", "Vite"] },
  { label: "Backend", skills: ["Node.js", "Express", "FastAPI", "WebSockets", "REST API", "gRPC", "Prisma", "Redis"] },
  { label: "AI / ML", skills: ["Python", "OpenCV", "TensorFlow", "LangChain", "LLM Integration", "Hugging Face", "Pandas", "PyTorch"] },
  { label: "DevOps", skills: ["Docker", "Kubernetes", "NGINX", "CI/CD", "GitHub Actions", "Terraform", "AWS", "Linux"] },
];

export const experiences = [
  {
    year: "2024 – Present",
    role: "Senior AI Engineer",
    company: "Freelance",
    type: "Full-time",
    desc: "Designing and deploying large-scale AI inference pipelines, LLM orchestration systems, and real-time backend architectures for enterprise clients globally.",
    stack: ["LangChain", "FastAPI", "Kubernetes", "Redis", "LLM"],
  },
  {
    year: "2023 – 2024",
    role: "Full Stack Developer",
    company: "Freelance",
    type: "Contract",
    desc: "Built scalable SaaS platforms with React, Next.js and Node.js. Delivered real-time collaborative tools, WebSocket systems, and AI-powered applications.",
    stack: ["React", "Node.js", "WebSockets", "MongoDB", "Docker"],
  },
  {
    year: "2022 – 2023",
    role: "AI & Computer Vision",
    company: "Research Projects",
    type: "Research",
    desc: "Developed proctoring and surveillance systems using OpenCV and TensorFlow. Built automated assessment pipelines integrating computer vision with ML classifiers.",
    stack: ["Python", "OpenCV", "TensorFlow", "PostgreSQL", "NGINX"],
  },
];

export const projects = [
  {
    num: "01",
    title: "AI Interview Intelligence Platform",
    desc: "End-to-end AI-powered interview system with real-time speech analysis, behavioral pattern recognition, and automated scoring pipelines. Processes 10k+ sessions concurrently.",
    stack: ["LangChain", "FastAPI", "WebSockets", "Redis", "React", "OpenCV"],
    highlights: ["Multimodal AI analysis", "Sub-100ms latency", "95% accuracy scoring"],
    color: "#D4AF37",

  },
  {
    num: "02",
    title: "Collaborative AI IDE",
    desc: "Real-time collaborative code editor with AI pair programming, intelligent autocomplete, multi-user sync via CRDTs, and integrated CI/CD pipelines.",
    stack: ["React", "Node.js", "Y.js", "Monaco", "Docker", "WebRTC"],
    highlights: ["Real-time CRDT sync", "AI code generation", "Zero-latency collab"],
    color: "#FFB066",
  },
  {
    num: "03",
    title: "Real-Time Proctoring System",
    desc: "Computer vision proctoring platform with gaze tracking, activity classification, and behavioral anomaly detection. Deployed across 200+ institutions.",
    stack: ["Python", "OpenCV", "TensorFlow", "PostgreSQL", "NGINX", "FastAPI"],
    highlights: ["99.2% anomaly detection", "Privacy-first architecture", "200+ institutions"],
    color: "#D4AF37",
  },
  {
    num: "04",
    title: "DevOps Automation Platform",
    desc: "Infrastructure-as-code platform with automated deployment pipelines, container orchestration, cost optimization, and intelligent alerting systems.",
    stack: ["Kubernetes", "Terraform", "GitHub Actions", "Prometheus", "Grafana", "AWS"],
    highlights: ["80% deployment speed boost", "Zero-downtime deployments", "Auto cost optimization"],
    color: "#FFB066",
  },
];

export const services = [
  { icon: "⬡", title: "Full Stack Development", desc: "Scalable web apps with React, Next.js, Node.js and modern toolchains. End-to-end product engineering." },
  { icon: "◈", title: "AI / ML Systems", desc: "LLM integration, computer vision pipelines, NLP systems, and production-grade AI infrastructure." },
  { icon: "⬡", title: "DevOps & Deployment", desc: "Docker, Kubernetes, CI/CD pipelines. Zero-downtime deployments and infrastructure automation." },
  { icon: "◈", title: "Cloud Infrastructure", desc: "AWS/GCP architecture, serverless systems, auto-scaling, and cost-optimized cloud deployments." },
  { icon: "⬡", title: "Real-Time Systems", desc: "WebSocket architectures, event-driven systems, and sub-10ms latency engineering." },
  { icon: "◈", title: "Backend Architecture", desc: "Microservices, API design, database optimization, and high-throughput system design." },
];

export const contactDetails = [
  { label: "Email", value: "rupammanna@example.com" },
  { label: "Location", value: "Remote / Global" },
  { label: "Availability", value: "Open to projects" },
];

export const socialLinks = ["GitHub", "LinkedIn", "Twitter", "Dribbble"];