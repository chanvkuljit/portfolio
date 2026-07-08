import type { Project } from "@/types/portfolio";

export const seriousProjects: Project[] = [
  {
    title: "AI Diet Planner & Recipe Generator",
    description:
      "A responsive full-stack web application generating complete weekly meal plans in under 5 seconds with 90% ingredient relevance using a fine-tuned Llama 3.1 LLM (LoRA technique on 10,000+ recipe-ingredient pairs).",
    image: "",
    tech: [
      "React.js",
      "Next.js",
      "Supabase",
      "PostgreSQL",
      "Modal.com",
      "Fine-Tuned LLM API",
    ],
    githubUrl: "https://github.com/chanvkuljit",
    liveUrl: "",
    featured: true,
  },
  {
    title: "Real-Time University Communication Platform",
    description:
      "Consolidated academic collaboration into a single platform supporting 50+ concurrent users with zero performance degradation. Handles 1,000+ daily API requests with real-time UI updates and in-app video calls (<200ms latency).",
    image: "",
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Agora RTC API",
      "REST APIs",
    ],
    githubUrl: "https://github.com/chanvkuljit",
    liveUrl: "",
    featured: true,
  },
];


