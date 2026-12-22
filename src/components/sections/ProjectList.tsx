"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { ProjectSchematic } from "@/components/artwork/schematics/ProjectSchematic";

interface ProjectListProps {
  onSelectProject: (project: Project) => void;
}

export function ProjectList({ onSelectProject }: ProjectListProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section
      id="work"
      className="mx-auto max-w-5xl border-b border-line px-6 py-24 sm:py-28"
    >
      {/* Section Header */}
      <div className="flex flex-col justify-between gap-3 pb-10 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-accent">
            01 // Selected Engineering Work
          </p>
          <h2 className="mt-2 font-serif text-3xl tracking-tight text-ink sm:text-4xl">
            Production &amp; Empirical Systems
          </h2>
        </div>
        <p className="font-mono text-xs text-muted">
          Select a row to inspect architecture &amp; trade-offs
        </p>
      </div>

      {/* Editorial Index Rows */}
      <div
        className="border-t border-line"
        onMouseLeave={() => setHoveredId(null)}
      >
        {projects.map((project, idx) => {
          const isHovered = hoveredId === project.id;
          const isDimmed = hoveredId !== null && !isHovered;

          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              onMouseEnter={() => setHoveredId(project.id)}
              onFocus={() => setHoveredId(project.id)}
              onBlur={() => setHoveredId(null)}
              onClick={() => onSelectProject(project)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectProject(project);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Inspect architecture for ${project.title}`}
              className={`group grid cursor-pointer grid-cols-1 gap-8 border-b border-line py-10 transition-opacity duration-300 ease-out focus-visible:outline-none lg:grid-cols-[52px_1fr_320px] lg:items-center ${
                isDimmed ? "opacity-45" : "opacity-100"
              }`}
            >
              {/* Column 1: Index */}
              <div className="self-start pt-1 font-mono text-xs tracking-wider text-muted transition-colors duration-200 group-hover:text-accent">
                {project.index}
              </div>

              {/* Column 2: Engineering Summary & Metrics */}
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="text-xl font-medium tracking-tight text-ink transition-transform duration-300 ease-out group-hover:translate-x-1 sm:text-2xl">
                    {project.title}
                  </h3>
                  <span className="font-mono text-xs text-muted">
                    // {project.subtitle}
                  </span>
                </div>

                {/* Verified Benchmark Line */}
                <p className="mt-2 font-mono text-xs text-accent">
                  {project.headlineMetric}
                </p>

                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-[15px]">
                  {project.summary}
                </p>

                {/* Tech Stack & Actions */}
                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-line bg-surface/60 px-2 py-0.5 font-mono text-[11px] text-ink/85"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="ml-auto flex items-center gap-4 pt-1 font-mono text-xs sm:pt-0">
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 text-muted transition-colors hover:text-ink"
                    >
                      Source <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <span className="inline-flex items-center gap-1 text-ink transition-transform duration-200 group-hover:translate-x-0.5">
                      Architecture <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </div>

              {/* Column 3: Interactive System Schematic */}
              <div className="w-full max-w-[340px] rounded-lg border border-line bg-surface/40 p-2 transition-colors duration-300 group-hover:border-ink/30 lg:max-w-none">
                <ProjectSchematic
                  schematicId={project.schematicId}
                  active={isHovered}
                />
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}