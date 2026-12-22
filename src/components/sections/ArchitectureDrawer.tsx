"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { ProjectSchematic } from "@/components/artwork/schematics/ProjectSchematic";

interface ArchitectureDrawerProps {
  project: Project | null;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
}

export function ArchitectureDrawer({
  project,
  onClose,
  onSelectProject,
}: ArchitectureDrawerProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, onClose]);

  const currentIndex = project
    ? projects.findIndex((p) => p.id === project.id)
    : -1;
  const prevProject =
    currentIndex > 0 ? projects[currentIndex - 1] : projects[projects.length - 1];
  const nextProject =
    currentIndex >= 0 && currentIndex < projects.length - 1
      ? projects[currentIndex + 1]
      : projects[0];

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-bg/75 backdrop-blur-xs"
          />

          {/* Slide-over Panel */}
          <motion.aside
            data-lenis-prevent
            initial={{ x: "100%" }}
            animate={{ x: "0%" }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-line bg-bg text-ink"
          >
            {/* Top Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-line bg-bg/90 px-6 py-4 backdrop-blur-md sm:px-8">
              <div className="flex items-center gap-3 font-mono text-xs text-muted">
                <span className="text-accent">CASE {project.index}</span>
                <span>/</span>
                <span>ARCHITECTURE NOTE</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close architecture drawer"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line bg-surface/60 text-muted transition-colors hover:border-ink/40 hover:text-ink cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 px-6 py-8 sm:px-8 sm:py-10">
              <h2
                id="drawer-project-title"
                className="font-serif text-3xl tracking-tight text-ink sm:text-4xl"
              >
                {project.title}
              </h2>
              <p className="mt-1.5 font-mono text-xs text-muted">
                {project.subtitle}
              </p>

              <p className="mt-4 inline-block rounded border border-line bg-surface/70 px-3 py-1 font-mono text-xs text-accent">
                {project.headlineMetric}
              </p>

              {/* Active Schematic */}
              <div className="mt-7 rounded-lg border border-line bg-surface/40 p-4">
                <ProjectSchematic
                  schematicId={project.schematicId}
                  active={true}
                />
              </div>

              {/* Overview */}
              <p className="mt-7 text-sm leading-relaxed text-ink/90 sm:text-[15px]">
                {project.summary}
              </p>

              {/* Problem */}
              <div className="mt-8 border-t border-line pt-6">
                <h3 className="font-mono text-xs uppercase tracking-wider text-muted">
                  01 // Engineering Bottleneck
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-[15px]">
                  {project.problem}
                </p>
              </div>

              {/* System Architecture */}
              <div className="mt-8 border-t border-line pt-6">
                <h3 className="font-mono text-xs uppercase tracking-wider text-muted">
                  02 // System Design &amp; Implementation
                </h3>
                <ul className="mt-3.5 space-y-3">
                  {project.architecture.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm leading-relaxed text-ink/90"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Trade-offs */}
              <div className="mt-8 border-t border-line pt-6">
                <h3 className="font-mono text-xs uppercase tracking-wider text-muted">
                  03 // Key Trade-Offs
                </h3>
                <ul className="mt-3.5 space-y-3">
                  {project.tradeoffs.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-muted"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack & Repo */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-line bg-surface/60 px-2.5 py-0.5 font-mono text-[11px] text-ink/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-full bg-ink px-4 font-mono text-xs font-medium text-bg transition-opacity hover:opacity-90"
                >
                  <span>View Repository</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Bottom Project Switcher */}
            <div className="grid grid-cols-2 border-t border-line bg-surface/40 font-mono text-xs">
              <button
                type="button"
                onClick={() => onSelectProject(prevProject)}
                className="flex items-center gap-2 border-r border-line px-6 py-4 text-left text-muted transition-colors hover:bg-surface hover:text-ink cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">
                  {prevProject.index} {prevProject.title.split("—")[0].trim()}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onSelectProject(nextProject)}
                className="flex items-center justify-end gap-2 px-6 py-4 text-right text-muted transition-colors hover:bg-surface hover:text-ink cursor-pointer"
              >
                <span className="truncate">
                  {nextProject.index} {nextProject.title.split("—")[0].trim()}
                </span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" />
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}