"use client";

import { motion } from "motion/react";
import { credentials, stackGroups } from "@/data/credentials";

export function Credentials() {
  return (
    <>
      {/* 02 // Credentials & Benchmarks */}
      <section
        id="credentials"
        className="mx-auto max-w-5xl border-b border-line px-6 py-24 sm:py-28"
      >
        <div className="pb-10">
          <p className="font-mono text-xs uppercase tracking-wider text-accent">
            02 // Credentials &amp; Benchmarks
          </p>
          <h2 className="mt-2 font-serif text-3xl tracking-tight text-ink sm:text-4xl">
            Verified Engineering Signal
          </h2>
        </div>

        <div className="grid grid-cols-1 border-t border-l border-line sm:grid-cols-2">
          {credentials.map((item, idx) => (
            <motion.div
              key={item.value}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.5,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="border-r border-b border-line p-6 sm:p-8"
            >
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                {item.label}
              </p>
              <h3 className="mt-2 text-lg font-medium tracking-tight text-ink">
                {item.value}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {item.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 03 // Technical Stack */}
      <section
        id="stack"
        className="mx-auto max-w-5xl border-b border-line px-6 py-24 sm:py-28"
      >
        <div className="pb-10">
          <p className="font-mono text-xs uppercase tracking-wider text-accent">
            03 // Technical Stack
          </p>
          <h2 className="mt-2 font-serif text-3xl tracking-tight text-ink sm:text-4xl">
            Core Systems &amp; ML Tooling
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-10 border-t border-line pt-10 md:grid-cols-3 md:gap-8">
          {stackGroups.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <h3 className="font-mono text-xs uppercase tracking-wider text-muted">
                {group.category}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded border border-line bg-surface/60 px-2.5 py-1 font-mono text-xs text-ink/90 transition-colors hover:border-ink/40"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}