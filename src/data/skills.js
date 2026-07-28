import { Monitor, Server, BrainCircuit, Cloud, Cpu, Network } from "lucide-react";
import { FaAws } from "react-icons/fa";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiFramer,
  SiThreedotjs,
  SiGraphql,
  SiVite,
  SiNodedotjs,
  SiExpress,
  SiFastapi,
  SiSocketdotio,
  SiPostman,
  SiPrisma,
  SiRedis,
  SiPython,
  SiOpencv,
  SiTensorflow,
  SiLangchain,
  SiOpenaigym,
  SiHuggingface,
  SiPandas,
  SiPytorch,
  SiDocker,
  SiKubernetes,
  SiNginx,
  SiCircleci,
  SiGithubactions,
  SiTerraform,
  SiLinux,
} from "react-icons/si";

export const skillTree = [
  {
    title: "Frontend",
    icon: Monitor,
    color: "#D4AF37", // Gold
    children: [
      { title: "React", icon: SiReact },
      { title: "Next.js", icon: SiNextdotjs },
      { title: "TypeScript", icon: SiTypescript },
      { title: "Tailwind CSS", icon: SiTailwindcss },
      { title: "Framer Motion", icon: SiFramer },
      { title: "Three.js", icon: SiThreedotjs },
      { title: "GraphQL", icon: SiGraphql },
      { title: "Vite", icon: SiVite },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    color: "#FFB066", // Orange
    children: [
      { title: "Node.js", icon: SiNodedotjs },
      { title: "Express", icon: SiExpress },
      { title: "FastAPI", icon: SiFastapi },
      { title: "WebSockets", icon: SiSocketdotio },
      { title: "REST API", icon: SiPostman },
      { title: "gRPC", icon: Network }, // Using Lucide Network icon for gRPC
      { title: "Prisma", icon: SiPrisma },
      { title: "Redis", icon: SiRedis },
    ],
  },
  {
    title: "AI / ML",
    icon: BrainCircuit,
    color: "#D4AF37", // Gold
    children: [
      { title: "Python", icon: SiPython },
      { title: "OpenCV", icon: SiOpencv },
      { title: "TensorFlow", icon: SiTensorflow },
      { title: "LangChain", icon: SiLangchain },
      { title: "LLM Integration", icon: SiOpenaigym }, // Using OpenAI Gym (OpenAI flower logo)
      { title: "Hugging Face", icon: SiHuggingface },
      { title: "Pandas", icon: SiPandas },
      { title: "PyTorch", icon: SiPytorch },
    ],
  },
  {
    title: "DevOps",
    icon: Cloud,
    color: "#FFB066", // Orange
    children: [
      { title: "Docker", icon: SiDocker },
      { title: "Kubernetes", icon: SiKubernetes },
      { title: "NGINX", icon: SiNginx },
      { title: "CI/CD", icon: SiCircleci },
      { title: "GitHub Actions", icon: SiGithubactions },
      { title: "Terraform", icon: SiTerraform },
      { title: "AWS", icon: FaAws }, // Using FontAwesome AWS icon
      { title: "Linux", icon: SiLinux },
    ],
  },
];

export const centerNodeInfo = {
  title: "Technical Arsenal",
  icon: Cpu,
  color: "#FFB066",
};
