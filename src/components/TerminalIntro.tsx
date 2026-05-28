"use client";

import { useEffect, useState } from "react";

const lines = [
  {
    prefix: "$ ",
    prefixColor: "#4ade80",
    parts: [
      { text: "initializing skai.tech ", color: "#e2e8f0" },
      { text: "v1.42.1", color: "#f97316" },
    ],
  },
  {
    prefix: "$ ",
    prefixColor: "#4ade80",
    parts: [
      { text: "loading modules: ", color: "#e2e8f0" },
      { text: "[design, code, ai, cloud]", color: "#60a5fa" },
      { text: " ... ", color: "#e2e8f0" },
      { text: "done", color: "#4ade80" },
    ],
  },
  {
    prefix: "$ ",
    prefixColor: "#4ade80",
    parts: [
      { text: "compiling interface ........ ", color: "#e2e8f0" },
      { text: "done", color: "#4ade80" },
    ],
  },
  {
    prefix: "$ ",
    prefixColor: "#4ade80",
    parts: [
      { text: "deploying to production ...... ", color: "#e2e8f0" },
      { text: "done", color: "#4ade80" },
    ],
  },
  {
    prefix: "> ",
    prefixColor: "#e2e8f0",
    parts: [
      { text: "ready. ", color: "#e2e8f0" },
      { text: "launching SKAI", color: "#e2e8f0" },
      { text: " ■", color: "#f97316", blink: true },
    ],
    isLast: true,
  },
];

// Delay before each line appears (ms)
const LINE_DELAYS = [150, 450, 750, 1050, 1400];
// How long the last line stays before fade
const HOLD_DURATION = 800;
// Fade duration (ms) — must match CSS transition
const FADE_DURATION = 600;

export default function TerminalIntro() {
  const [visibleLines, setVisibleLines] = useState(0);
  const [fading, setFading] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    LINE_DELAYS.forEach((delay, i) => {
      timers.push(
        setTimeout(() => setVisibleLines(i + 1), delay)
      );
    });

    const lastDelay = LINE_DELAYS[LINE_DELAYS.length - 1];
    timers.push(
      setTimeout(() => setFading(true), lastDelay + HOLD_DURATION)
    );
    timers.push(
      setTimeout(() => setDone(true), lastDelay + HOLD_DURATION + FADE_DURATION)
    );

    return () => timers.forEach(clearTimeout);
  }, []);

  if (done) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "#0d1117",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: fading ? 0 : 1,
        transition: `opacity ${FADE_DURATION}ms ease`,
        pointerEvents: fading ? "none" : "all",
      }}
    >
      <div
        style={{
          background: "#161b22",
          border: "1px solid #30363d",
          borderRadius: "10px",
          width: "min(560px, 92vw)",
          overflow: "hidden",
          boxShadow: "0 24px 80px rgba(0,0,0,0.7)",
          fontFamily: "'JetBrains Mono', monospace",
        }}
      >
        {/* Title bar */}
        <div
          style={{
            background: "#21262d",
            padding: "10px 16px",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            borderBottom: "1px solid #30363d",
          }}
        >
          <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#ff5f57", display: "inline-block" }} />
          <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#febc2e", display: "inline-block" }} />
          <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#28c840", display: "inline-block" }} />
          <span style={{ color: "#8b949e", fontSize: 13, marginLeft: 8 }}>skai@phnom-penh ~ zsh</span>
        </div>

        {/* Terminal body */}
        <div style={{ padding: "24px 28px 28px", minHeight: 160 }}>
          {lines.slice(0, visibleLines).map((line, i) => (
            <div
              key={i}
              style={{
                marginBottom: i < lines.length - 1 ? 10 : 0,
                fontSize: "clamp(12px, 2.2vw, 14px)",
                lineHeight: 1.7,
                animation: "fadeInLine 0.25s ease",
              }}
            >
              <span style={{ color: line.prefixColor }}>{line.prefix}</span>
              {line.parts.map((part, j) => (
                <span
                  key={j}
                  style={{
                    color: part.color,
                    animation: (part as { blink?: boolean }).blink ? "blink 1s step-end infinite" : undefined,
                  }}
                >
                  {part.text}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes fadeInLine {
          from { opacity: 0; transform: translateY(4px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0; }
        }
      `}</style>
    </div>
  );
}
