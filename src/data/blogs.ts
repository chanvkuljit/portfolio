export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  readingTime: string;
  tags: string[];
  content: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "fine-tuning-llama-3-1-meal-planner",
    title: "Fine-Tuning Llama 3.1 for AI Meal Planning",
    description:
      "How I used the LoRA technique on 10,000+ recipe-ingredient pairs to generate custom weekly diet plans in under 5 seconds.",
    date: "2026-06-15",
    readingTime: "5 min read",
    tags: ["AI/ML", "Llama 3.1", "LoRA", "Next.js", "Modal.com"],
    content: `
When building the AI Diet Planner & Recipe Generator, one of the biggest challenges was ensuring ingredient relevance and reducing inference latency.

By leveraging Low-Rank Adaptation (LoRA) on over 10,000 recipe-ingredient pairs and hosting the fine-tuned model on serverless GPUs with Modal.com, we achieved 90% ingredient relevance while keeping full weekly meal plan generation under 5 seconds.
    `,
  },
  {
    slug: "smart-india-hackathon-learnings",
    title: "Lessons from Smart India Hackathon Grand Finale",
    description:
      "Key takeaways on rapid prototyping, API architecture, and team collaboration under intense hackathon time limits.",
    date: "2026-05-10",
    readingTime: "4 min read",
    tags: ["Hackathon", "SIH 2024", "Engineering", "Teamwork"],
    content: `
Participating in Smart India Hackathon 2024 and finishing as Grand Finale Runner-Up taught our team crucial lessons about shipping software under pressure.

First make it work, then make it scalable. Clear communication and clean REST API contracts between frontend and backend were the keys to our success.
    `,
  },
];

