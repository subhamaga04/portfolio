"use client";

import { motion } from "motion/react";

interface SchematicProps {
  active: boolean;
}

const nodes = [
  { id: "n0", x: 128, y: 68, active: true },
  { id: "n1", x: 156, y: 48, active: true },
  { id: "n2", x: 154, y: 88, active: false },
  { id: "n3", x: 178, y: 68, active: false },
  { id: "n4", x: 196, y: 52, active: true },
];

const baseEdges = [
  [0, 1],
  [0, 2],
  [1, 3],
  [2, 3],
  [1, 4],
  [3, 4],
];

export function DocIntelSchematic({ active }: SchematicProps) {
  return (
    <svg
      viewBox="0 0 320 132"
      className="h-auto w-full select-none"
      role="img"
      aria-label="DocIntel RAG schematic showing SHA-256 deduplication, pgvector HNSW graph search, and SSE token streaming"
    >
      {/* Stage 1: SHA-256 Dedup */}
      <rect
        x="14"
        y="34"
        width="68"
        height="64"
        rx="6"
        fill="var(--bg)"
        stroke="var(--line)"
        strokeWidth="1"
      />
      <text
        x="48"
        y="48"
        textAnchor="middle"
        fill="var(--muted)"
        fontSize="7.5"
        fontFamily="var(--font-jetbrains-mono), monospace"
      >
        SHA-256
      </text>
      {[62, 72, 82].map((y, idx) => (
        <line
          key={y}
          x1="24"
          y1={y}
          x2={idx === 1 ? "62" : "72"}
          y2={y}
          stroke={active && idx === 0 ? "var(--accent)" : "var(--muted)"}
          strokeOpacity={active && idx === 0 ? 0.9 : 0.45}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      ))}

      {/* Connector 1 -> 2 */}
      <line
        x1="82"
        y1="66"
        x2="110"
        y2="66"
        stroke="var(--line)"
        strokeWidth="1"
      />
      {active && (
        <motion.circle
          r="2"
          cy="66"
          fill="var(--accent)"
          initial={{ cx: 84, opacity: 0 }}
          animate={{ cx: [84, 108], opacity: [0, 1, 0] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
        />
      )}

      {/* Stage 2: pgvector HNSW Graph */}
      <rect
        x="110"
        y="22"
        width="100"
        height="88"
        rx="6"
        fill="var(--bg)"
        stroke={active ? "var(--accent)" : "var(--line)"}
        strokeOpacity={active ? 0.55 : 1}
        strokeWidth="1"
      />
      <text
        x="160"
        y="35"
        textAnchor="middle"
        fill={active ? "var(--accent)" : "var(--muted)"}
        fontSize="7.5"
        fontFamily="var(--font-jetbrains-mono), monospace"
      >
        pgvector HNSW
      </text>

      {baseEdges.map(([a, b]) => (
        <line
          key={`${a}-${b}`}
          x1={nodes[a].x}
          y1={nodes[a].y}
          x2={nodes[b].x}
          y2={nodes[b].y}
          stroke="var(--line)"
          strokeWidth="1"
        />
      ))}

      {/* Highlighted HNSW nearest-neighbor path */}
      <motion.path
        d="M 128 68 L 156 48 L 196 52"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={false}
        animate={{
          pathLength: active ? 1 : 0.25,
          opacity: active ? 1 : 0.35,
        }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      />

      {nodes.map((node) => (
        <circle
          key={node.id}
          cx={node.x}
          cy={node.y}
          r={node.id === "n4" ? 3.5 : 2.5}
          fill={
            active && node.active ? "var(--accent)" : "var(--muted)"
          }
          fillOpacity={active && node.active ? 1 : 0.55}
        />
      ))}

      {/* Connector 2 -> 3 */}
      <line
        x1="210"
        y1="66"
        x2="236"
        y2="66"
        stroke="var(--line)"
        strokeWidth="1"
      />

      {/* Stage 3: SSE Token Stream */}
      <rect
        x="236"
        y="34"
        width="70"
        height="64"
        rx="6"
        fill="var(--bg)"
        stroke="var(--line)"
        strokeWidth="1"
      />
      <text
        x="271"
        y="48"
        textAnchor="middle"
        fill="var(--muted)"
        fontSize="7.5"
        fontFamily="var(--font-jetbrains-mono), monospace"
      >
        SSE STREAM
      </text>

      {[
        { y: 60, w: 46, delay: 0 },
        { y: 71, w: 36, delay: 0.12 },
        { y: 82, w: 50, delay: 0.24 },
      ].map((bar, i) => (
        <g key={bar.y}>
          <rect
            x="246"
            y={bar.y}
            width={bar.w}
            height="3"
            rx="1.5"
            fill="var(--line)"
          />
          <motion.rect
            x="246"
            y={bar.y}
            width={bar.w}
            height="3"
            rx="1.5"
            fill="var(--accent)"
            style={{ transformOrigin: "246px center" }}
            initial={false}
            animate={{
              scaleX: active ? [0.2, 1, 1] : 0.35,
              opacity: active ? [0.4, 1, 0.85] : 0.3,
            }}
            transition={{
              duration: 1.4,
              delay: active ? bar.delay : 0,
              repeat: active ? Infinity : 0,
              repeatDelay: 0.4,
              ease: "easeOut",
            }}
          />
        </g>
      ))}
    </svg>
  );
}