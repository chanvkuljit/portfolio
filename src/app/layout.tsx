import type { Metadata, Viewport } from "next";
import { Inconsolata } from "next/font/google";
import type { ReactNode } from "react";
import { PageShell } from "@/components/layout/page-shell";
import { ThemeProvider } from "@/components/layout/theme-provider";
import "./globals.css";

const inconsolata = Inconsolata({
  subsets: ["latin"],
  variable: "--font-inconsolata",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kuldeep Chanv | Software Engineer & Full Stack Developer",
  description:
    "Portfolio of Kuldeep Chanv, a Software Engineer and MCA graduate building responsive web applications, scalable REST APIs, and AI/ML integrated systems.",
  keywords: [
    "Kuldeep Chanv",
    "chanvkuldeep",
    "chanvkuljit",
    "Kuldeep Chanv portfolio",
    "Software Engineer",
    "Full Stack Developer",
    "AI/ML Developer",
    "React Developer",
    "Node.js Developer",
    "Next.js Developer",
  ],
  authors: [{ name: "Kuldeep Chanv" }],
  creator: "Kuldeep Chanv",
  openGraph: {
    title: "Kuldeep Chanv | Software Engineer & Full Stack Developer",
    description:
      "Software Engineer focused on responsive web apps, REST APIs, and AI/ML integrations.",
    url: "https://kuldeepchanv.vercel.app/",
    siteName: "Kuldeep Chanv Portfolio",
    type: "website",
    images: [
      {
        url: "https://kuldeepchanv.vercel.app/",
        width: 1200,
        height: 630,
        alt: "Kuldeep Chanv Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kuldeep Chanv | Software Engineer & Full Stack Developer",
    description:
      "Portfolio of Kuldeep Chanv, Software Engineer and Full Stack Developer.",
    images: ["https://kuldeepchanv.vercel.app/"],
  },
};


export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inconsolata.variable} font-sans antialiased`}>
        <ThemeProvider>
          <PageShell>{children}</PageShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
