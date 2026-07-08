"use client";

/* eslint-disable @next/next/no-img-element */
import { Card } from "@/components/ui/card";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

type HoverAvatarProps = {
  className?: string;
};

export function HoverAvatar({ className }: HoverAvatarProps) {
  const avatarSrc = "/images/kuldeep-avatar.jpg";

  return (
    <Card className={cn("relative overflow-hidden p-4", className)}>
      <div className="aspect-square rounded-2xl border border-border bg-[radial-gradient(circle_at_top_left,hsl(var(--muted))_0,transparent_42%),linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:100%_100%,24px_24px,24px_24px] p-5">
        <div
          tabIndex={0}
          className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border border-border bg-background/80 outline-none ring-offset-background transition duration-300 hover:scale-[1.02] focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={`${profile.name} avatar`}
        >
          <img
            src={avatarSrc}
            alt={`${profile.name} avatar`}
            className="h-full w-full object-cover object-[center_30%] rounded-2xl"
            draggable={false}
          />

        </div>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-sm text-muted-foreground">India</span>
        <span className="rounded-full border border-border bg-background px-2.5 py-1 text-xs font-medium text-muted-foreground">
          Available
        </span>
      </div>
    </Card>
  );
}

