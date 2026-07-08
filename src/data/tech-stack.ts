import type { TechStackItem } from "@/types/portfolio";

export const techStack: TechStackItem[] = [
  { name: "Python", iconSlug: "python", category: "Language", fallbackLabel: "Py" },
  { name: "JavaScript", iconSlug: "javascript", category: "Language", fallbackLabel: "JS" },
  { name: "Java", iconSlug: "java", category: "Language", fallbackLabel: "Java" },
  { name: "TypeScript", iconSlug: "typescript", category: "Language", fallbackLabel: "TS" },
  { name: "React", iconSlug: "react", category: "Frontend", fallbackLabel: "React" },
  { name: "Next.js", iconSlug: "nextjs", category: "Frontend", fallbackLabel: "Next" },
  { name: "Node.js", iconSlug: "nodejs", category: "Backend", fallbackLabel: "Node" },
  { name: "Express.js", iconSlug: "express", category: "Backend", fallbackLabel: "Ex" },
  { name: "Tailwind CSS", iconSlug: "tailwindcss", category: "Frontend", fallbackLabel: "TW" },
  { name: "Supabase", iconSlug: "supabase", category: "Backend", fallbackLabel: "Supa" },
  { name: "PostgreSQL", iconSlug: "postgresql", category: "Database", fallbackLabel: "PG" },
  { name: "MongoDB", iconSlug: "mongodb", category: "Database", fallbackLabel: "MDB" },
  { name: "MySQL", iconSlug: "mysql", category: "Database", fallbackLabel: "SQL" },
  { name: "Git", iconSlug: "git", category: "Tooling", fallbackLabel: "Git" },
  { name: "GitHub", iconSlug: "github", category: "Tooling", fallbackLabel: "GH" },
  { name: "Docker", iconSlug: "docker", category: "DevOps", fallbackLabel: "Docker" },
  { name: "Linux", iconSlug: "linux", category: "DevOps", fallbackLabel: "Linux" },
  { name: "AWS", iconSlug: "aws", category: "Cloud", fallbackLabel: "AWS" },
  { name: "Vercel", iconSlug: "vercel", category: "Cloud", fallbackLabel: "Vercel" },
  { name: "Postman", iconSlug: "postman", category: "Tooling", fallbackLabel: "PM" },
];

