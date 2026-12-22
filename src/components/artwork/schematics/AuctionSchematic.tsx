"use client";

import { motion } from "motion/react";

interface SchematicProps {
  active: boolean;
}

const lanes = [
  { id: "B1", y: 36, delay: 0 },
  { id: "B2", y: 66, delay: 0.45 },
  { id: "B3", y: 96, delay: 0.9 },
];

const ledgerRows = [
  { label: "#1  $410", y: 53, delay: 0.2 },
  { label: "#2  $425", y: 71, delay: 0.65 },
  { label: "#3  $440", y: 89, delay: 1.1 },
];

export function AuctionSchematic({ active }: SchematicProps) {
  return (
    <svg
      viewBox="0 0 320 132"
      className="h-auto w-full select-none"
      role="img"
      aria-label="Online auction concurrency schematic showing parallel bids serialized through SELECT FOR UPDATE row locking"
    >
      {/* Incoming concurrent bidder lanes */}
      {lanes.map((lane) => (
        <g key={lane.id}>
          <text
            x="14"
            y={lane.y + 2.5}
            fill="var(--muted)"
            fontSize="7.5"
            fontFamily="var(--font-jetbrains-mono), monospace"
          >
            {lane.id}
          </text>
          <line
            x1="32"
            y1={lane.y}
            x2="118"
            y2={lane.y}
            stroke="var(--line)"
            strokeWidth="1"
          />
          <line
            x1="118"
            y1={lane.y}
            x2="142"
            y2="66"
            stroke="var(--line)"
            strokeWidth="1"
          />

          {/* Competing bid packet */}
          <motion.circle
            cy={lane.y}
            r="2.4"
            fill="var(--accent)"
            initial={false}
            animate={
              active
                ? {
                    cx: [34, 114, 114],
                    opacity: [0, 1, 0],
                  }
                : { cx: 68, opacity: 0.4 }
            }
            transition={{
              duration: 1.6,
              delay: active ? lane.delay : 0,
              repeat: active ? Infinity : 0,
              ease: "easeInOut",
            }}
          />
        </g>
      ))}

      {/* Center: PostgreSQL Row Lock Gate */}
      <rect
        x="142"
        y="30"
        width="64"
        height="72"
        rx="6"
        fill="var(--bg)"
        stroke={active ? "var(--accent)" : "var(--line)"}
        strokeOpacity={active ? 0.65 : 1}
        strokeWidth="1"
      />
      <rect
        x="162"
        y="39"
        width="24"
        height="3.5"
        rx="1.75"
        fill={active ? "var(--accent)" : "var(--muted)"}
        fillOpacity={active ? 0.95 : 0.4}
      />
      <text
        x="174"
        y="61"
        textAnchor="middle"
        fill="var(--ink)"
        fontSize="7.5"
        fontFamily="var(--font-jetbrains-mono), monospace"
      >
        SELECT
      </text>
      <text
        x="174"
        y="72"
        textAnchor="middle"
        fill={active ? "var(--accent)" : "var(--muted)"}
        fontSize="7"
        fontFamily="var(--font-jetbrains-mono), monospace"
      >
        FOR UPDATE
      </text>
      <text
        x="174"
        y="90"
        textAnchor="middle"
        fill="var(--muted)"
        fontSize="6.5"
        fontFamily="var(--font-jetbrains-mono), monospace"
      >
        ROW LOCK
      </text>

      {/* Serialized exit trace */}
      <line
        x1="206"
        y1="66"
        x2="230"
        y2="66"
        stroke="var(--line)"
        strokeWidth="1"
      />

      {/* Right: Committed Monotonic Ledger */}
      <rect
        x="230"
        y="24"
        width="76"
        height="84"
        rx="6"
        fill="var(--bg)"
        stroke="var(--line)"
        strokeWidth="1"
      />
      <text
        x="268"
        y="38"
        textAnchor="middle"
        fill="var(--muted)"
        fontSize="7.5"
        fontFamily="var(--font-jetbrains-mono), monospace"
      >
        PG COMMIT
      </text>

      {ledgerRows.map((row) => (
        <g key={row.label}>
          <rect
            x="239"
            y={row.y - 8}
            width="58"
            height="13"
            rx="3"
            fill="var(--surface)"
          />
          <motion.text
            x="268"
            y={row.y + 1}
            textAnchor="middle"
            fill={active ? "var(--accent)" : "var(--ink)"}
            fontSize="7.5"
            fontFamily="var(--font-jetbrains-mono), monospace"
            initial={false}
            animate={{ opacity: active ? [0.45, 1, 0.85] : 0.7 }}
            transition={{
              duration: 1.6,
              delay: active ? row.delay : 0,
              repeat: active ? Infinity : 0,
            }}
          >
            {row.label}
          </motion.text>
        </g>
      ))}
    </svg>
  );
}