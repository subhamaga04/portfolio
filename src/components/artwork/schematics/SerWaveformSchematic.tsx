"use client";

import { motion } from "motion/react";

interface SchematicProps {
  active: boolean;
}

const barHeights = [
  10, 18, 28, 22, 36, 44, 30, 16, 38, 48, 42, 26, 34, 46, 28, 20, 32, 24, 14, 10,
];

export function SerWaveformSchematic({ active }: SchematicProps) {
  return (
    <svg
      viewBox="0 0 320 132"
      className="h-auto w-full select-none"
      role="img"
      aria-label="Speech emotion recognition schematic showing acoustic waveform bars processed by WavLM Base+ with 74.1% CREMA-D UAR and 61.3% RAVDESS UAR"
    >
      {/* Left: Acoustic Waveform */}
      <rect
        x="14"
        y="24"
        width="124"
        height="84"
        rx="6"
        fill="var(--bg)"
        stroke="var(--line)"
        strokeWidth="1"
      />
      <text
        x="76"
        y="37"
        textAnchor="middle"
        fill="var(--muted)"
        fontSize="7"
        fontFamily="var(--font-jetbrains-mono), monospace"
      >
        SPEAKER-INDEP. AUDIO
      </text>

      <line
        x1="23"
        y1="72"
        x2="129"
        y2="72"
        stroke="var(--line)"
        strokeWidth="1"
      />

      {barHeights.map((h, i) => {
        const x = 26 + i * 5.1;
        const y = 72 - h / 2;
        const isPeak = h >= 36;

        return (
          <motion.rect
            key={i}
            x={x}
            y={y}
            width="2.4"
            height={h}
            rx="1.2"
            fill={active && isPeak ? "var(--accent)" : "var(--ink)"}
            fillOpacity={active ? (isPeak ? 0.95 : 0.45) : 0.35}
            style={{ transformOrigin: `${x + 1.2}px 72px` }}
            initial={false}
            animate={
              active
                ? {
                    scaleY: [1, 0.55 + ((i % 4) * 0.18), 1.12, 1],
                  }
                : { scaleY: 1 }
            }
            transition={{
              duration: 1.35,
              delay: active ? i * 0.045 : 0,
              repeat: active ? Infinity : 0,
              ease: "easeInOut",
            }}
          />
        );
      })}

      {/* Connector 1 -> 2 */}
      <line
        x1="138"
        y1="66"
        x2="158"
        y2="66"
        stroke="var(--line)"
        strokeWidth="1"
      />

      {/* Center: WavLM Base+ Encoder */}
      <rect
        x="158"
        y="42"
        width="54"
        height="48"
        rx="6"
        fill="var(--bg)"
        stroke={active ? "var(--accent)" : "var(--line)"}
        strokeOpacity={active ? 0.65 : 1}
        strokeWidth="1"
      />
      <text
        x="185"
        y="63"
        textAnchor="middle"
        fill="var(--ink)"
        fontSize="8"
        fontFamily="var(--font-jetbrains-mono), monospace"
      >
        WavLM
      </text>
      <text
        x="185"
        y="74"
        textAnchor="middle"
        fill={active ? "var(--accent)" : "var(--muted)"}
        fontSize="7"
        fontFamily="var(--font-jetbrains-mono), monospace"
      >
        Base+
      </text>

      {/* Connector 2 -> 3 */}
      <line
        x1="212"
        y1="66"
        x2="232"
        y2="66"
        stroke="var(--line)"
        strokeWidth="1"
      />

      {/* Right: Generalization Metrics */}
      <rect
        x="232"
        y="24"
        width="74"
        height="84"
        rx="6"
        fill="var(--bg)"
        stroke="var(--line)"
        strokeWidth="1"
      />
      <text
        x="269"
        y="38"
        textAnchor="middle"
        fill="var(--muted)"
        fontSize="7.5"
        fontFamily="var(--font-jetbrains-mono), monospace"
      >
        BENCHMARK
      </text>

      {/* CREMA-D 74.1% */}
      <text
        x="241"
        y="53"
        fill="var(--ink)"
        fontSize="6.8"
        fontFamily="var(--font-jetbrains-mono), monospace"
      >
        CREMA 74.1%
      </text>
      <rect x="241" y="57" width="56" height="4" rx="2" fill="var(--line)" />
      <motion.rect
        x="241"
        y="57"
        width="41.5"
        height="4"
        rx="2"
        fill="var(--accent)"
        style={{ transformOrigin: "241px center" }}
        initial={false}
        animate={{ scaleX: active ? 1 : 0.85 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* RAVDESS 61.3% */}
      <text
        x="241"
        y="77"
        fill="var(--ink)"
        fontSize="6.8"
        fontFamily="var(--font-jetbrains-mono), monospace"
      >
        RAVD 61.3%
      </text>
      <rect x="241" y="81" width="56" height="4" rx="2" fill="var(--line)" />
      <motion.rect
        x="241"
        y="81"
        width="34.3"
        height="4"
        rx="2"
        fill="var(--accent)"
        fillOpacity="0.8"
        style={{ transformOrigin: "241px center" }}
        initial={false}
        animate={{ scaleX: active ? 1 : 0.85 }}
        transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}