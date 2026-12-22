"use client";

import { useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { profile } from "@/data/profile";

export function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="mx-auto max-w-5xl px-6 pt-20 pb-16">
      <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-accent">
            {profile.availability}
          </p>
          <h2 className="mt-3 font-serif text-3xl tracking-tight text-ink sm:text-4xl">
            Let&apos;s build resilient systems.
          </h2>
          <button
            type="button"
            onClick={handleCopy}
            className="mt-5 inline-flex items-center gap-2 font-mono text-sm text-muted transition-colors hover:text-ink cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-accent" />
                <span className="text-accent">Copied {profile.email}</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                <span>{profile.email}</span>
              </>
            )}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-6 font-mono text-xs text-muted">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-ink"
          >
            GitHub <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-ink"
          >
            LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={profile.links.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-ink"
          >
            LeetCode <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-ink"
          >
            Resume <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      <div className="mt-14 flex items-center justify-between border-t border-line pt-6 font-mono text-[11px] text-muted">
        <span>
          © 2026 {profile.name}
        </span>
        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 transition-colors hover:text-ink cursor-pointer"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3 w-3" />
        </button>
      </div>
    </footer>
  );
}