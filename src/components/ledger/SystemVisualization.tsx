import { motion } from "framer-motion";
import type { Verdict } from "@/data/mockTransactions";
import { verdictToken } from "./VerdictBadge";

interface Props {
  /** Verdict currently being routed through the core, if any. */
  activeVerdict: Verdict | null;
  evaluating: boolean;
  label?: string;
}

const branches: { verdict: Verdict; x: number }[] = [
  { verdict: "ALLOWED", x: 140 },
  { verdict: "FLAGGED", x: 400 },
  { verdict: "BLOCKED", x: 660 },
];

export function SystemVisualization({ activeVerdict, evaluating, label }: Props) {
  const core = { x: 400, y: 168 };
  const accent = activeVerdict ? verdictToken[activeVerdict] : "var(--signal)";

  return (
    <div className="relative w-full">
      <svg
        viewBox="0 0 800 300"
        className="h-[280px] w-full md:h-[340px]"
        role="img"
        aria-label="Agent to Ledger to transaction outcome flow"
      >
        <defs>
          <radialGradient id="coreGlow">
            <stop
              offset="0%"
              stopColor={accent}
              stopOpacity="0.55"
            />
            <stop offset="100%" stopColor={accent} stopOpacity="0" />
          </radialGradient>
          <linearGradient id="lineFade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--grid)" stopOpacity="0.15" />
            <stop offset="50%" stopColor="var(--grid)" stopOpacity="0.9" />
            <stop offset="100%" stopColor="var(--grid)" stopOpacity="0.15" />
          </linearGradient>
        </defs>

        {/* agent node */}
        <g>
          <rect
            x={330}
            y={18}
            width={140}
            height={34}
            rx={4}
            fill="color-mix(in oklab, var(--surface-raised) 90%, transparent)"
            stroke="var(--border)"
          />
          <text
            x={400}
            y={40}
            textAnchor="middle"
            fontFamily="var(--font-mono)"
            fontSize="12"
            letterSpacing="4"
            fill="var(--muted-foreground)"
          >
            AGENT
          </text>
        </g>

        {/* agent -> core */}
        <line
          x1={400}
          y1={52}
          x2={400}
          y2={core.y - 62}
          stroke="url(#lineFade)"
          strokeWidth={1}
        />
        <motion.circle
          r={3}
          fill="var(--signal)"
          cx={400}
          cy={56}
          initial={{ opacity: 0, y: 0 }}
          animate={{
            y: [0, core.y - 120],
            opacity: [0, 1, 0],
          }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          style={{ filter: "drop-shadow(0 0 6px var(--signal))" }}
        />

        {/* ambient core glow */}
        <circle cx={core.x} cy={core.y} r={110} fill="url(#coreGlow)" />

        {/* layered rings */}
        {[62, 48, 34].map((r, i) => (
          <motion.circle
            key={r}
            cx={core.x}
            cy={core.y}
            r={r}
            fill="none"
            stroke={i === 2 ? accent : "var(--grid)"}
            strokeOpacity={i === 2 ? 0.9 : 0.5}
            strokeWidth={i === 2 ? 1.4 : 1}
            strokeDasharray={i === 0 ? "4 10" : i === 1 ? "2 6" : undefined}
            animate={{ rotate: i === 0 ? 360 : i === 1 ? -360 : 0 }}
            transition={{
              duration: 40 - i * 8,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{ transformOrigin: `${core.x}px ${core.y}px` }}
          />
        ))}

        {/* evaluating expanding ring */}
        {evaluating && (
          <motion.circle
            cx={core.x}
            cy={core.y}
            r={34}
            fill="none"
            stroke={accent}
            strokeWidth={1}
            initial={{ r: 34, opacity: 0.8 }}
            animate={{ r: 105, opacity: 0 }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeOut" }}
          />
        )}

        <circle
          cx={core.x}
          cy={core.y}
          r={22}
          fill="color-mix(in oklab, var(--surface-raised) 92%, transparent)"
          stroke={accent}
          strokeOpacity={0.8}
        />
        <text
          x={core.x}
          y={core.y + 4}
          textAnchor="middle"
          fontFamily="var(--font-mono)"
          fontSize="10"
          letterSpacing="1"
          fill="var(--foreground)"
        >
          LDG
        </text>

        {/* branches */}
        {branches.map((b) => {
          const active = activeVerdict === b.verdict;
          const color = verdictToken[b.verdict];
          const path = `M ${core.x} ${core.y + 62} C ${core.x} ${core.y + 110}, ${b.x} ${core.y + 60}, ${b.x} ${core.y + 106}`;
          return (
            <g key={b.verdict}>
              <path
                d={path}
                fill="none"
                stroke={active ? color : "var(--grid)"}
                strokeOpacity={active ? 0.9 : 0.35}
                strokeWidth={active ? 1.6 : 1}
              />
              {active && (
                <motion.circle
                  r={3.5}
                  cx={0}
                  cy={0}
                  fill={color}
                  initial={{ offsetDistance: "0%", opacity: 0 }}
                  animate={{ offsetDistance: "100%", opacity: [0, 1, 1, 0] }}
                  transition={{ duration: 0.9, ease: "easeInOut" }}
                  style={{
                    offsetPath: `path("${path}")`,
                    filter: `drop-shadow(0 0 8px ${color})`,
                  }}
                />
              )}
              <rect
                x={b.x - 62}
                y={core.y + 106}
                width={124}
                height={30}
                rx={4}
                fill="color-mix(in oklab, var(--surface) 85%, transparent)"
                stroke={active ? color : "var(--border)"}
                strokeOpacity={active ? 0.8 : 0.6}
              />
              <text
                x={b.x}
                y={core.y + 126}
                textAnchor="middle"
                fontFamily="var(--font-mono)"
                fontSize="11"
                letterSpacing="3"
                fill={active ? color : "var(--muted-foreground)"}
              >
                {b.verdict}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="pointer-events-none flex justify-center pb-4">
        <span className="text-mono-label">
          {label ?? "AGENT → LEDGER → TRANSACTION"}
        </span>
      </div>
    </div>
  );
}
