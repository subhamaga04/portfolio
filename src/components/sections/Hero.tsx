"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowDownRight, ArrowUpRight, Check, Copy } from "lucide-react";
import { profile } from "@/data/profile";
import { HeroVectorGrid } from "@/components/artwork/HeroVectorGrid";
import { Reveal } from "@/components/ui/Reveal";

export function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section className="relative border-b border-line">
      <HeroVectorGrid />

      <div className="relative z-10 mx-auto max-w-5xl px-6 pt-24 pb-20 sm:pt-32 sm:pb-28">
        {/* Eyebrow metadata */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs tracking-wider uppercase text-muted"
        >
          <span className="text-accent">
            {profile.role} — {profile.specialization}
          </span>
          <span className="text-line">/</span>
          <span>{profile.location}</span>
        </motion.div>

        {/* Display Heading */}
        <div className="mt-7 max-w-4xl">
          <Reveal delay={0.05}>
            <h1 className="font-serif text-5xl leading-[1.04] tracking-tight text-ink sm:text-7xl">
              {profile.name}
            </h1>
          </Reveal>

          <Reveal delay={0.14} className="mt-5">
            <p className="text-xl leading-snug font-normal tracking-tight text-ink/90 sm:text-2xl">
              {profile.headline}
            </p>
          </Reveal>
        </div>

        {/* Supporting Statement */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 max-w-2xl text-base leading-relaxed text-muted"
        >
          {profile.subheadline}
        </motion.p>

        {/* Primary & Secondary Actions */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#work"
            className="group inline-flex h-11 items-center gap-2 rounded-full bg-ink px-6 text-sm font-medium text-bg transition-transform duration-200 ease-out hover:opacity-90 active:scale-[0.98]"
          >
            <span>Selected Work</span>
            <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </a>

          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-11 items-center gap-2 rounded-full border border-line bg-bg/70 px-6 text-sm font-medium text-ink backdrop-blur-xs transition-colors duration-200 hover:border-ink/50"
          >
            <span>Resume (PDF)</span>
            <ArrowUpRight className="h-4 w-4 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
          </a>
        </motion.div>

        {/* Quiet Editorial Links Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.42 }}
          className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6 font-mono text-xs text-muted"
        >
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-ink"
          >
            GitHub <ArrowUpRight className="h-3 w-3" />
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-ink"
          >
            LinkedIn <ArrowUpRight className="h-3 w-3" />
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-ink cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-accent" />
                <span className="text-accent">Email copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" />
                <span>{profile.email}</span>
              </>
            )}
          </button>
          <span className="ml-auto hidden text-muted/80 sm:inline">
            {profile.availability}
          </span>
        </motion.div>
      </div>
    </section>
  );
}