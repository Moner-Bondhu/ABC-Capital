"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { insights } from "@/data/insights";
import { cn } from "@/lib/cn";
import { InsightCard, sectorLabel } from "./InsightCard";

const sorted = [...insights].sort((a, b) => b.date.localeCompare(a.date));
const filters = ["all", ...Array.from(new Set(sorted.map((i) => i.sector)))];

export function InsightsExplorer() {
  const [active, setActive] = useState("all");
  const shown = active === "all" ? sorted : sorted.filter((i) => i.sector === active);

  return (
    <>
      <div role="group" aria-label="Filter by sector" className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={active === f}
            onClick={() => setActive(f)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm transition",
              active === f ? "border-ink bg-ink text-white" : "border-slate-ink/15 text-slate-ink/70 hover:border-slate-ink/50 hover:text-slate-ink",
            )}
          >
            {f === "all" ? "All" : sectorLabel(f)}
          </button>
        ))}
      </div>
      <motion.div layout className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((i) => (
            <motion.div
              key={i.slug}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3 }}
            >
              <InsightCard insight={i} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
