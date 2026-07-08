import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { Project } from "@/types/portfolio";

export function ProjectCard({ project }: { project: Project }) {
  const hasGitHubUrl = Boolean(project.githubUrl.trim());
  const hasLiveUrl = Boolean(project.liveUrl.trim());

  return (
    <Card className="group overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-foreground/20 hover:shadow-subtle">
      <div className="relative flex aspect-[16/9] items-center justify-center overflow-hidden border-b border-border bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:22px_22px]">
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            fill
            className="object-cover"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        ) : (
          <div className="relative flex h-full w-full flex-col justify-between p-5 bg-gradient-to-br from-card/90 via-card to-background">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-500/70" />
              </div>
              <span className="rounded-full border border-border/60 bg-background/50 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                {project.tech[0] || "App"} Workspace
              </span>
            </div>
            <div className="my-auto flex flex-col items-center justify-center gap-2 px-4 text-center">
              <div className="rounded-xl border border-border bg-background/80 px-4 py-2.5 shadow-sm backdrop-blur-md">
                <span className="font-mono text-xs font-semibold text-foreground">
                  {project.title}
                </span>
              </div>
              <p className="font-mono text-[11px] text-muted-foreground/80">
                $ deploy --stack {project.tech.slice(0, 3).join("+")}
              </p>
            </div>
            <div className="flex items-center justify-between border-t border-border/40 pt-2 font-mono text-[10px] text-muted-foreground/60">
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                production ready
              </span>
              <span>100% full-stack</span>
            </div>
          </div>
        )}

      </div>
      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold tracking-normal">{project.title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {project.description}
            </p>
          </div>
          {(hasGitHubUrl || hasLiveUrl) && (
            <div className="flex shrink-0 items-center gap-2">
              {hasGitHubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} GitHub repository`}
                  className="rounded-full p-2 text-muted-foreground transition hover:bg-accent hover:text-foreground"
                >
                  <FaGithub className="h-4 w-4" />
                </a>
              )}
              {hasLiveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} live site`}
                  className="rounded-full p-2 text-muted-foreground transition hover:bg-accent hover:text-foreground"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <Badge key={tech} className="bg-background text-muted-foreground">
              {tech}
            </Badge>
          ))}
        </div>
      </div>
    </Card>
  );
}
