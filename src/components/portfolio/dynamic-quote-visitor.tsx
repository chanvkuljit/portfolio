"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { quotes } from "@/data/quotes";
import type { Quote } from "@/types/portfolio";

export function DynamicQuoteVisitor() {
  const [quote, setQuote] = useState<Quote>(quotes[0]);

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex] ?? quotes[0]);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="grid gap-5 p-5 md:grid-cols-[1fr_auto] md:items-center">
        <blockquote>
          <p className="text-sm leading-6 text-muted-foreground">
            &quot;{quote.text}&quot;
          </p>
          <footer className="mt-2 text-sm font-medium">
            — {quote.author}
          </footer>
        </blockquote>
        <p className="w-fit rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-muted-foreground shadow-sm">
          ✨ Developer Mindset
        </p>
      </Card>
    </motion.div>
  );
}

