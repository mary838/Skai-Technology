"use client";
import { useState } from "react";

const STEPS = [
  {
    num: "01",
    title: "Research & Discovery",
    desc: "User interviews, analytics deep-dives, competitor audits. We don't design in the dark.",
    tag: "user-research.ts",
  },
  {
    num: "02",
    title: "Wireframe & Architecture",
    desc: "Information hierarchy, user flows, low-fidelity prototypes tested with real users.",
    tag: "wireframe.fig",
  },
  {
    num: "03",
    title: "High-Fidelity Design",
    desc: "Pixel-perfect mockups, design systems with tokens, interactive prototypes in Figma.",
    tag: "design-system.fig",
  },
  {
    num: "04",
    title: "Test & Handoff",
    desc: "Usability testing, A/B variants, developer handoff with specs, assets, and motion guidelines.",
    tag: "handoff.dev",
  },
];

export default function DesignDNA() {
  const [active, setActive] = useState(3);

  return (
    <section className="py-24" id="designdna" style={{ background: "var(--off-white)" }}>
      <div className="container mx-auto px-8 lg:px-16 max-w-[1600px]">
        <div className="text-center mb-14">
          <span className="text-accent text-[17px] font-bold uppercase tracking-[3px] block mb-3 reveal">Design DNA</span>
          <h2 className="font-heading font-bold text-prussian mb-3 reveal bm-title" style={{ lineHeight: 1.1, transitionDelay: "0.1s" }}>
            How we craft digital experiences.
          </h2>
          <p className="text-gray-500 bm-desc mx-auto max-w-md reveal" style={{ transitionDelay: "0.2s" }}>
            From research to pixel-perfect handoff — our UX/UI process is built for clarity, speed, and delight.
          </p>
        </div>

        {/* Desktop */}
        <div className="hidden lg:grid gap-10" style={{ gridTemplateColumns: "1fr 1.2fr", alignItems: "start" }}>
          {/* Timeline */}
          <div className="flex flex-col reveal-left" style={{ transitionDelay: "0.1s" }}>
            {STEPS.map((s, i) => (
              <div
                key={s.num}
                className={`flex gap-5 cursor-pointer p-4 rounded-xl transition-all ${active === i ? "" : "hover:bg-white"}`}
                onClick={() => setActive(i)}
              >
                <div className="flex flex-col items-center flex-shrink-0 w-5">
                  <div className={`w-3 h-3 rounded-full border-2 border-white flex-shrink-0 transition-all z-10 ${active === i ? "shadow-[0_0_0_4px_rgba(176,32,69,0.12)]" : ""}`}
                    style={{ background: active === i ? "var(--accent)" : "var(--gray-200)", width: 12, height: 12 }} />
                  {i < STEPS.length - 1 && (
                    <div className="flex-1 w-0.5 my-1 min-h-5 transition-colors"
                      style={{ background: active === i ? "var(--accent)" : "var(--gray-200)", width: 2 }} />
                  )}
                </div>
                <div className="pb-8">
                  <div className="text-[17px] font-mono font-bold mb-1 transition-colors" style={{ color: active === i ? "var(--accent)" : "var(--gray-300)" }}>
                    {s.num}
                  </div>
                  <h3 className="font-bold text-[22px] mb-1.5 transition-colors" style={{ color: active === i ? "var(--accent)" : "var(--prussian)" }}>
                    {s.title}
                  </h3>
                  <p className="text-gray-500 text-[20px] mb-2" style={{ maxWidth: 340 }}>{s.desc}</p>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[17px] font-semibold font-mono border transition-all"
                    style={{
                      background: active === i ? "rgba(176,32,69,0.06)" : "var(--gray-100)",
                      borderColor: active === i ? "rgba(176,32,69,0.12)" : "var(--gray-200)",
                      color: active === i ? "var(--accent)" : "var(--gray-400)"
                    }}>
                    <i className="fa-solid fa-file-code text-[9px]" /> {s.tag}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Preview */}
          <div className="dna-preview reveal-right" style={{ transitionDelay: "0.25s" }}>
            <div className="flex items-center gap-3 p-2.5 border-b" style={{ background: "#1e293b", borderColor: "rgba(255,255,255,0.06)" }}>
              <div className="flex gap-1.5">
                {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
                  <span key={c} className="w-2 h-2 rounded-full" style={{ background: c }} />
                ))}
              </div>
              <div className="flex gap-0.5 ml-3 overflow-x-auto">
                {STEPS.map((s, i) => (
                  <span key={s.tag} onClick={() => setActive(i)}
                    className={`px-2.5 py-1 rounded text-[10px] font-mono font-semibold cursor-pointer transition-all whitespace-nowrap ${active === i ? "text-white/80 bg-white/10" : "text-white/30 hover:text-white/60"}`}>
                    {s.tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="p-7 min-h-80">
              {active === 0 && <ResearchPreview />}
              {active === 1 && <WireframePreview />}
              {active === 2 && <DesignPreview />}
              {active === 3 && <HandoffPreview />}
            </div>
          </div>
        </div>

        {/* Mobile */}
        <div className="lg:hidden reveal">
          <div className="flex gap-2 overflow-x-auto pb-1 mb-5">
            {STEPS.map((s, i) => (
              <button key={s.num} onClick={() => setActive(i)}
                className={`flex-shrink-0 flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-semibold border transition-all ${active === i ? "bg-prussian border-prussian text-white" : "bg-white border-gray-200 text-gray-500"}`}>
                <span className="font-mono text-[10px] font-bold opacity-50">{s.num}</span> {s.title.split(" ")[0]}
              </button>
            ))}
          </div>
          <div className="bg-white border border-gray-200 rounded-2xl p-5 mb-4">
            <h3 className="text-prussian font-bold text-base mb-1.5">{STEPS[active].title}</h3>
            <p className="text-gray-500 text-sm mb-2.5">{STEPS[active].desc}</p>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-mono font-semibold bg-accent/5 border border-accent/10 text-accent">
              <i className="fa-solid fa-file-code text-[9px]" /> {STEPS[active].tag}
            </span>
          </div>
          {/* Mobile Preview */}
          <div className="dna-preview">
            <div className="flex items-center gap-3 p-2.5 border-b" style={{ background: "#1e293b", borderColor: "rgba(255,255,255,0.06)" }}>
              <div className="flex gap-1.5">
                {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
                  <span key={c} className="w-2 h-2 rounded-full" style={{ background: c }} />
                ))}
              </div>
              <span className="font-mono text-[10px] text-white/50 ml-1">{STEPS[active].tag}</span>
            </div>
            <div className="p-5 min-h-60">
              {active === 0 && <ResearchPreview />}
              {active === 1 && <WireframePreview />}
              {active === 2 && <DesignPreview />}
              {active === 3 && <HandoffPreview />}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ResearchPreview() {
  const cards = [
    { icon: "fa-users", label: "User Satisfaction", pct: "87%", meta: "NPS Score", bar: 87 },
    { icon: "fa-chart-line", label: "Conversion Rate", pct: "12.4%", meta: "vs 8.1% avg", bar: 62 },
    { icon: "fa-eye", label: "User Retention", pct: "94%", meta: "30-day avg", bar: 94 },
    { icon: "fa-bolt", label: "Task Completion", pct: "76%", meta: "Core flows", bar: 76 },
  ];
  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-white/60">
          <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          Research Active
        </div>
        <span className="font-mono text-[10px] text-white/30">user-research.ts</span>
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        {cards.map((c) => (
          <div key={c.label} className="rounded-xl p-3.5 border border-white/5 hover:border-accent/30 transition-colors" style={{ background: "rgba(255,255,255,0.04)" }}>
            <div className="flex items-center justify-between mb-2">
              <i className={`fa-solid ${c.icon} text-accent-light text-sm`} style={{ color: "var(--accent-light)" }} />
              <span className="font-mono text-xs font-bold text-white/70">{c.pct}</span>
            </div>
            <div className="text-[11px] font-semibold text-white/55 mb-0.5">{c.label}</div>
            <div className="font-mono text-[9px] text-white/25 mb-2">{c.meta}</div>
            <div className="h-0.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
              <div className="h-full rounded-full" style={{ width: `${c.bar}%`, background: "linear-gradient(90deg,var(--accent),var(--accent-light))" }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function WireframePreview() {
  return (
    <div className="flex flex-col gap-3">
      <div className="rounded-xl border overflow-hidden" style={{ borderColor: "rgba(255,255,255,0.08)", border: "1px dashed rgba(255,255,255,0.12)" }}>
        {/* Nav */}
        <div className="flex items-center justify-between px-3 py-2 border-b border-white/5">
          <div className="w-5 h-3 rounded" style={{ background: "rgba(255,255,255,0.12)" }} />
          <div className="flex gap-1.5">
            {[18, 22, 18, 20].map((w, i) => (
              <span key={i} className="h-0.5 rounded" style={{ width: w, background: i === 1 ? "rgba(176,32,69,0.5)" : "rgba(255,255,255,0.08)" }} />
            ))}
          </div>
          <div className="w-7 h-2.5 rounded" style={{ background: "rgba(255,255,255,0.15)" }} />
        </div>
        {/* Hero block */}
        <div className="flex items-center gap-4 px-3 py-4">
          <div className="flex-1">
            {[{ w: "85%", h: 8 }, { w: "65%", h: 7 }, { w: "90%", h: 4 }].map((l, i) => (
              <div key={i} className="rounded mb-1" style={{ width: l.w, height: l.h, background: "rgba(255,255,255,0.1)" }} />
            ))}
            <div className="flex gap-2 mt-2.5">
              <div className="rounded-md" style={{ width: 44, height: 12, background: "rgba(255,255,255,0.15)" }} />
              <div className="rounded-md border border-white/10" style={{ width: 36, height: 12 }} />
            </div>
          </div>
          <div className="flex-shrink-0 rounded-lg flex items-center justify-center border border-dashed border-white/10" style={{ width: 80, height: 60 }}>
            <i className="fa-solid fa-image text-white/10 text-lg" />
          </div>
        </div>
        {/* Cards row */}
        <div className="grid grid-cols-3 gap-1.5 px-3 pb-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="p-2 rounded border border-dashed border-white/10 flex gap-1.5">
              <div className="w-3.5 h-3.5 rounded flex-shrink-0" style={{ background: "rgba(255,255,255,0.08)" }} />
              <div className="flex-1 pt-0.5">
                <div className="h-1 rounded mb-1" style={{ width: "80%", background: "rgba(255,255,255,0.1)" }} />
                <div className="h-0.5 rounded" style={{ width: "60%", background: "rgba(255,255,255,0.06)" }} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex gap-3 justify-center">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex flex-col items-center gap-1">
            <div className={`w-2 h-2 rounded-full border transition-all`}
              style={{ background: i === 2 ? "var(--accent)" : "rgba(255,255,255,0.1)", borderColor: i === 2 ? "var(--accent)" : "rgba(255,255,255,0.15)" }} />
            <span className="font-mono text-[8px]" style={{ color: i === 2 ? "var(--accent-light)" : "rgba(255,255,255,0.25)" }}>{`0${i}`}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function DesignPreview() {
  const COLORS = [
    { bg: "#102E4A", name: "Prussian", hex: "#102E4A" },
    { bg: "#B02045", name: "Accent", hex: "#B02045" },
    { bg: "#E8456A", name: "Coral", hex: "#E8456A" },
    { bg: "#F3F5F9", name: "Slate", hex: "#F3F5F9" },
    { bg: "#1A3D5C", name: "Navy", hex: "#1A3D5C" },
  ];
  return (
    <div className="flex flex-col gap-5">
      <div>
        <div className="text-[9px] font-mono font-bold uppercase tracking-widest mb-2" style={{ color: "rgba(255,255,255,0.3)" }}>Colors</div>
        <div className="flex gap-2.5">
          {COLORS.map((c) => (
            <div key={c.name} className="flex flex-col items-center gap-1.5">
              <div className="w-9 h-9 rounded-lg border-2 transition-transform hover:scale-110"
                style={{ background: c.bg, borderColor: "rgba(255,255,255,0.08)" }} />
              <div className="text-center">
                <span className="block text-[9px] font-semibold" style={{ color: "rgba(255,255,255,0.45)" }}>{c.name}</span>
                <span className="block font-mono text-[8px]" style={{ color: "rgba(255,255,255,0.2)" }}>{c.hex}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div>
        <div className="text-[9px] font-mono font-bold uppercase tracking-widest mb-2" style={{ color: "rgba(255,255,255,0.3)" }}>Typography</div>
        <div className="flex flex-col gap-1.5">
          {[
            { preview: "Aa", name: "Heading 1", spec: "Space Grotesk · 48px · 700", previewSize: 22 },
            { preview: "Aa", name: "Heading 2", spec: "Space Grotesk · 36px · 700", previewSize: 18 },
            { preview: "Aa", name: "Body", spec: "Inter · 16px · 400", previewSize: 14 },
          ].map((t) => (
            <div key={t.name} className="flex items-center gap-3.5 rounded-lg p-2 border border-white/4" style={{ background: "rgba(255,255,255,0.05)" }}>
              <span className="font-bold text-white/60 min-w-8 text-center" style={{ fontFamily: t.name.includes("Body") ? "var(--font)" : "var(--heading)", fontSize: t.previewSize }}>{t.preview}</span>
              <div className="flex flex-col">
                <span className="text-[11px] font-semibold" style={{ color: "rgba(255,255,255,0.5)" }}>{t.name}</span>
                <span className="font-mono text-[9px]" style={{ color: "rgba(255,255,255,0.25)" }}>{t.spec}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function HandoffPreview() {
  return (
    <div className="flex flex-col gap-3.5">
      {/* Component inspect */}
      <div className="rounded-xl p-4 border relative" style={{ background: "rgba(255,255,255,0.03)", borderColor: "rgba(255,255,255,0.06)" }}>
        <div className="text-center mb-3">
          <span className="text-[10px] font-mono" style={{ color: "rgba(255,255,255,0.3)" }}>Button / Primary / Large</span>
        </div>
        <div className="flex justify-center">
          <div className="flex items-center gap-2 px-7 py-3 rounded-full font-semibold text-sm border-2 border-dashed text-white"
            style={{ borderColor: "var(--accent-light)", background: "var(--prussian-light)" }}>
            Start your project <i className="fa-solid fa-arrow-right text-xs" />
          </div>
        </div>
        <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2">
          <span className="px-1.5 py-0.5 rounded font-mono text-[9px]" style={{ background: "rgba(176,32,69,0.15)", color: "var(--accent-light)" }}>padding: 16px 32px</span>
        </div>
      </div>
      {/* Code */}
      <div className="rounded-xl overflow-hidden border border-white/5">
        <div className="flex items-center gap-1.5 px-3.5 py-2 border-b border-white/4 text-[10px] font-mono" style={{ background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.35)" }}>
          <span className="w-1.5 h-1.5 rounded-full bg-green-400" /> styles.css
        </div>
        <div className="p-3.5 font-mono text-[11px] leading-7">
          {[
            [".btn-primary", null, null],
            [null, "padding", "16px 32px"],
            [null, "border-radius", "100px"],
            [null, "background", "#102E4A"],
            [null, "font-weight", "600"],
            [null, "font-size", "14px"],
            [null, "transition", "all 0.3s ease"],
          ].map((line, i) => (
            <div key={i} style={{ color: "rgba(255,255,255,0.35)" }}>
              {line[0] ? <span style={{ color: "#dcdcaa" }}>{line[0]} {"{"}</span>
                : line[1] ? <><span style={{ color: "#9cdcfe" }}>  {line[1]}</span>: <span style={{ color: "#ce9178" }}>{line[2]}</span>;</>
                  : "}"}
            </div>
          ))}
        </div>
      </div>
      {/* Export */}
      <div className="rounded-xl p-3 border border-white/5" style={{ background: "rgba(255,255,255,0.03)" }}>
        <div className="text-[10px] font-bold text-white/40 mb-2">Export Assets</div>
        <div className="grid grid-cols-2 gap-1.5">
          {[
            { icon: "fa-file-code", name: "tokens.json", size: "4.2 KB" },
            { icon: "fa-icons", name: "icons.svg", size: "12 KB" },
            { icon: "fa-palette", name: "theme.css", size: "8.6 KB" },
            { icon: "fa-film", name: "motion.mp4", size: "340 KB" },
          ].map((f) => (
            <div key={f.name} className="flex items-center gap-2 p-2 rounded-lg border border-white/4 hover:border-accent/40 transition-colors" style={{ background: "rgba(255,255,255,0.05)" }}>
              <i className={`fa-solid ${f.icon} text-[11px]`} style={{ color: "var(--accent-light)" }} />
              <span className="font-mono text-[10px] flex-1" style={{ color: "rgba(255,255,255,0.4)" }}>{f.name}</span>
              <span className="font-mono text-[9px]" style={{ color: "rgba(255,255,255,0.2)" }}>{f.size}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
