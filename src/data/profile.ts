import { createSocials } from "@/data/socials";
import type { Profile } from "@/types/portfolio";

const githubUsername = "chanvkuljit";
const email = "chanvkuldeep9485@gmail.com";
const xUrl = "";
const linkedinUrl = "https://www.linkedin.com/in/chanvkuldeep/";

export const profile: Profile = {
  name: "Kuldeep Chanv",
  title: "Software Engineer",
  subtitle: "Full-Stack & AI/ML Developer",
  location: "India",
  email,
  pronouns: "he/him",
  githubUsername,
  xUrl,
  linkedinUrl,
  calendarUrl: "",
  currentlyBuilding:
    "Currently building — AI-integrated full-stack web applications and scalable REST APIs.",
  bio: "I’m a Software Engineer and MCA graduate with experience in React.js, Node.js, Next.js, and REST APIs. I specialize in building responsive full-stack applications and integrating AI/ML models (like fine-tuned LLMs) into real-world production environments.",
  socials: createSocials(githubUsername, email),
};
