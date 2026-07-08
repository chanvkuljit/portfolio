import type { SocialLink } from "@/types/portfolio";

export function createSocials(githubUsername: string, email: string): SocialLink[] {
  return [
    ...(githubUsername.trim()
    ? [
        {
          label: "GitHub",
          href: `https://github.com/${githubUsername}`,
          icon: "github",
        },
      ]
    : []),
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/chanvkuldeep/",
      icon: "linkedin",
    },
    {
      label: "Email",
      href: `mailto:${email}`,
      icon: "mail",
    },
  ];
}

export const socials = createSocials("chanvkuljit", "chanvkuldeep9485@gmail.com");
