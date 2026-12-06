"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ProjectCard from "@/components/ProjectCard";
import { categoryCounts, projects, type ProjectCategory } from "@/lib/projects";

const counts = categoryCounts();
const categories = [...counts.keys()];
const ALL = "All";

export default function ProjectFilter() {
  const [active, setActive] = useState<string>(ALL);

  const visible =
    active === ALL
      ? projects
      : projects.filter((project) =>
          project.categories.includes(active as ProjectCategory),
        );

  if (projects.length === 0) {
    return (
      <p className="mt-10 rounded-3xl border border-white/8 bg-surface/80 p-10 text-center text-sm text-muted">
        Projects coming soon.
      </p>
    );
  }

  return (
    <div className="mt-9">
      {categories.length > 1 && (
        <div className="flex flex-wrap items-center gap-2">
          {[ALL, ...categories].map((category) => {
            const isActive = active === category;
            const count =
              category === ALL ? projects.length : (counts.get(category as ProjectCategory) ?? 0);

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActive(category)}
                aria-pressed={isActive}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 font-mono text-[10px] tracking-[0.12em] uppercase transition-all duration-300 ${
                  isActive
                    ? "border-[#c770ff] bg-[linear-gradient(180deg,#b53bff_0%,#8b16db_100%)] font-bold text-[#1a0a2a] shadow-[0_0_18px_rgba(166,36,245,0.22)]"
                    : "border-white/10 bg-white/[0.06] text-white/70 backdrop-blur-md hover:border-white/25 hover:text-white"
                }`}
              >
                {category}
                <span
                  className={`rounded-full px-1.5 py-px text-[9px] ${
                    isActive ? "bg-[#1a0a2a]/20 text-[#1a0a2a]" : "bg-white/10 text-white/60"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      )}

      <motion.div
        layout
        className="mt-6 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -6 }}
              transition={{ duration: 0.28, ease: "easeOut" as const }}
              className="flex"
            >
              <ProjectCard project={project} index={projects.indexOf(project)} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
