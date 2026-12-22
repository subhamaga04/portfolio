"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  FolderGit2,
  Moon,
  Search,
  Sun,
  Terminal,
  X,
} from "lucide-react";
import { profile } from "@/data/profile";
import { projects, type Project } from "@/data/projects";
import { useTheme } from "@/hooks/useTheme";

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectProject: (project: Project) => void;
}

interface CommandAction {
  id: string;
  group: "Projects" | "Navigation" | "Actions";
  label: string;
  hint: string;
  keywords: string;
  icon: React.ReactNode;
  onSelect: () => void;
}

export function CommandPalette({
  open,
  onOpenChange,
  onSelectProject,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { theme, toggleTheme } = useTheme();

  // Global Ctrl+K / Cmd+K listener
  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === "Escape" && open) {
        e.preventDefault();
        onOpenChange(false);
      }
    };

    window.addEventListener("keydown", handleGlobalKey);
    return () => window.removeEventListener("keydown", handleGlobalKey);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelectedIndex(0);
      const id = requestAnimationFrame(() => inputRef.current?.focus());
      return () => cancelAnimationFrame(id);
    }
  }, [open]);

  const actions: CommandAction[] = useMemo(() => {
    const projectActions: CommandAction[] = projects.map((proj) => ({
      id: `proj-${proj.id}`,
      group: "Projects",
      label: `Inspect ${proj.title}`,
      hint: proj.index,
      keywords: `${proj.title} ${proj.subtitle} ${proj.stack.join(" ")}`,
      icon: <FolderGit2 className="h-3.5 w-3.5 text-accent" />,
      onSelect: () => {
        onOpenChange(false);
        onSelectProject(proj);
      },
    }));

    const navActions: CommandAction[] = [
      {
        id: "nav-work",
        group: "Navigation",
        label: "Jump to Selected Work",
        hint: "#work",
        keywords: "work projects systems",
        icon: <Terminal className="h-3.5 w-3.5 text-muted" />,
        onSelect: () => {
          onOpenChange(false);
          document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "nav-credentials",
        group: "Navigation",
        label: "Jump to Credentials & Benchmarks",
        hint: "#credentials",
        keywords: "credentials amazon leetcode cgpa awards",
        icon: <Terminal className="h-3.5 w-3.5 text-muted" />,
        onSelect: () => {
          onOpenChange(false);
          document
            .getElementById("credentials")
            ?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "nav-stack",
        group: "Navigation",
        label: "Jump to Technical Stack",
        hint: "#stack",
        keywords: "stack skills python postgresql pytorch redis",
        icon: <Terminal className="h-3.5 w-3.5 text-muted" />,
        onSelect: () => {
          onOpenChange(false);
          document.getElementById("stack")?.scrollIntoView({ behavior: "smooth" });
        },
      },
    ];

    const quickActions: CommandAction[] = [
      {
        id: "act-theme",
        group: "Actions",
        label: `Switch to ${theme === "dark" ? "Warm Paper (Light)" : "Warm Obsidian (Dark)"}`,
        hint: "Theme",
        keywords: "theme dark light paper obsidian mode",
        icon:
          theme === "dark" ? (
            <Sun className="h-3.5 w-3.5 text-muted" />
          ) : (
            <Moon className="h-3.5 w-3.5 text-muted" />
          ),
        onSelect: () => {
          toggleTheme();
          onOpenChange(false);
        },
      },
      {
        id: "act-email",
        group: "Actions",
        label: copied ? "Copied email address" : `Copy Email (${profile.email})`,
        hint: "Clipboard",
        keywords: "email contact copy mail",
        icon: copied ? (
          <Check className="h-3.5 w-3.5 text-accent" />
        ) : (
          <Copy className="h-3.5 w-3.5 text-muted" />
        ),
        onSelect: async () => {
          try {
            await navigator.clipboard.writeText(profile.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
          } catch {
            window.location.href = `mailto:${profile.email}`;
          }
          onOpenChange(false);
        },
      },
      {
        id: "act-resume",
        group: "Actions",
        label: "Open Resume (PDF)",
        hint: "PDF",
        keywords: "resume cv pdf download",
        icon: <FileText className="h-3.5 w-3.5 text-muted" />,
        onSelect: () => {
          onOpenChange(false);
          window.open(profile.resumeUrl, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "act-github",
        group: "Actions",
        label: "Open GitHub Profile",
        hint: "External",
        keywords: "github code repositories",
        icon: <ArrowUpRight className="h-3.5 w-3.5 text-muted" />,
        onSelect: () => {
          onOpenChange(false);
          window.open(profile.links.github, "_blank", "noopener,noreferrer");
        },
      },
    ];

    return [...projectActions, ...navActions, ...quickActions];
  }, [theme, toggleTheme, copied, onOpenChange, onSelectProject]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [actions, query]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        filtered.length > 0 ? (prev + 1) % filtered.length : 0
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[selectedIndex]) {
      e.preventDefault();
      filtered[selectedIndex].onSelect();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[14vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => onOpenChange(false)}
            className="fixed inset-0 bg-bg/75 backdrop-blur-xs"
          />

          {/* Palette Window */}
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-xl border border-line bg-bg shadow-2xl"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-muted" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Type a project, stack keyword, or command..."
                className="w-full bg-transparent text-sm text-ink placeholder:text-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                aria-label="Close command palette"
                className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-muted hover:text-ink cursor-pointer"
              >
                ESC
              </button>
            </div>

            {/* Results */}
            <div
              data-lenis-prevent
              className="max-h-80 overflow-y-auto p-2"
            >
              {filtered.length === 0 ? (
                <p className="py-10 text-center font-mono text-xs text-muted">
                  No matching commands for &ldquo;{query}&rdquo;
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={item.onSelect}
                      className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors cursor-pointer ${
                        active ? "bg-surface text-ink" : "text-muted hover:text-ink"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        {item.icon}
                        <span className="truncate text-sm">{item.label}</span>
                      </span>
                      <span className="shrink-0 font-mono text-[11px] text-muted">
                        {item.hint}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Hint */}
            <div className="flex items-center justify-between border-t border-line bg-surface/40 px-4 py-2 font-mono text-[10px] text-muted">
              <span>↑↓ Navigate • ↵ Execute</span>
              <span className="inline-flex items-center gap-1">
                <X className="h-2.5 w-2.5" /> ESC to close
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}