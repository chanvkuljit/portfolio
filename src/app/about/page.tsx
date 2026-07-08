import { Card } from "@/components/ui/card";

export default function AboutPage() {
  return (
    <section className="py-16 md:py-24">
      <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
        ABOUT
      </p>
      <div className="max-w-2xl">
        <h1 className="text-4xl font-semibold tracking-normal text-foreground sm:text-5xl">
          About Me
        </h1>
        <p className="mt-4 text-lg leading-8 text-muted-foreground">
          A look into my background as an MCA graduate, software developer intern, and AI/ML enthusiast.
        </p>
      </div>
      <Card className="mt-8 max-w-2xl p-5">
        <h4 className="text-2xl font-semibold tracking-normal text-foreground">
          My Journey
        </h4>
        <br />
        <div className="space-y-5 text-sm leading-7 text-muted-foreground">
          <p>
            My passion for technology grew during my undergraduate studies in Information Technology at Marwadi University, where I built a solid foundation in core computer science, programming languages like Java and Python, and web fundamentals.
          </p>
        
          <p>
            To deepen my architectural and software engineering capabilities, I pursued a Master of Computer Applications (MCA) at MIT World Peace University. This is where I started combining modern web frameworks like React.js and Next.js with robust backend APIs and database systems.
          </p>
        
          <p>
            During my 6-month Software Developer Internship at Hashedbit Innovations, I gained invaluable real-world experience. I worked as an active engineering team member developing dynamic frontend components, integrating complex REST APIs, and maintaining clean code practices using Git branching and commit standards.
          </p>
        
          <p>
            Beyond traditional full-stack development, I became deeply fascinated by the intersection of web applications and Artificial Intelligence. I started experimenting with fine-tuning LLMs (like Llama 3.1 using LoRA) and deploying them on serverless infrastructure to solve practical everyday problems—such as generating instant nutrition meal plans or building real-time collaboration platforms with low-latency communication.
          </p>
        
          <p>
            Competitive hackathons have also played a huge role in shaping my mindset. Finishing as a Grand Finale Runner-Up in Smart India Hackathon 2024 and a University Finalist in 2022 taught me how to collaborate under intense pressure, communicate ideas clearly, and ship functional software quickly when it matters most.
          </p>
        </div>
      </Card>
      <br />
      <Card className="mt-8 max-w-2xl p-5">
        <h4 className="text-2xl font-semibold tracking-normal text-foreground">
          Currently Learning & Exploring
        </h4>
        <br />
        <div className="mt-4 space-y-5 text-sm leading-7 text-muted-foreground">
            <p>
              Right now, I am expanding my expertise in cloud deployments, containerization with Docker, and scalable microservices architectures. I want to ensure that the AI-powered full-stack applications I build can scale reliably in production environments.
            </p>
        
            <p>
              I am also exploring advanced LLM optimization techniques, serverless AI inference pipelines, real-time WebRTC communication protocols, and cloud storage integrations using AWS (EC2, S3).
            </p>
        
            <p>
              My goal is simple: to be an end-to-end software engineer who can architect robust backend systems, craft intuitive frontend interfaces, and seamlessly weave cutting-edge AI capabilities into everyday web products.
            </p>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {[
            "React.js",
            "Next.js",
            "Node.js",
            "Express.js",
            "REST APIs",
            "Fine-Tuned LLMs",
            "LoRA Technique",
            "Modal.com",
            "Supabase",
            "PostgreSQL",
            "MongoDB",
            "Docker Basics",
            "AWS (EC2, S3)",
            "Microservices",
            "Linux & OS",
          ].map((item) => (
            <span
              key={item}
              className="rounded-full border border-border bg-background px-3 py-1 text-xs text-muted-foreground"
            >
              {item}
            </span>
          ))}
        </div>
      </Card>
    </section>
  );
}
