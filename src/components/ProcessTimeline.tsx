"use client";

const STEPS = [
  {
    icon: "fa-magnifying-glass",
    hash: "a3f2b1c",
    branch: "HEAD",
    title: "Discovery",
    desc: "Goals, constraints, user personas. Team assigned within 48 hours.",
    time: "Day 1–2",
  },
  {
    icon: "fa-compass-drafting",
    hash: "8d4e2f1",
    title: "Architecture",
    desc: "Tech stack, system design, API schemas, sprint roadmap.",
    time: "Week 1",
  },
  {
    icon: "fa-code",
    hash: "c7b9a3e",
    title: "Build & Ship",
    desc: "2-week sprints, live demos, CI/CD, automated testing.",
    time: "Week 2–6",
  },
  {
    icon: "fa-rocket",
    hash: "f1e0d9c",
    title: "Scale & Support",
    desc: "Production launch, monitoring, performance tuning.",
    time: "Ongoing",
  },
];

export default function ProcessTimeline() {
  return (
    <section className="sec-pad sec-light" id="process">
      <div className="container mx-auto px-8 lg:px-16 max-w-[1600px]">
        <div className="sec-head text-center mb-12">
          <div className="sec-tag justify-center reveal">
            <i className="fa-solid fa-code-branch" /> Our Process
          </div>
          <h2 className="sec-title reveal font-heading mx-auto" style={{ display: "inline-block", transitionDelay: "0.1s" }}>
            From first call<br /> to production.
          </h2>
          <p className="sec-desc text-gray-500 text-[22px] mx-auto mt-4 reveal" style={{ transitionDelay: "0.2s" }}>Your project starts in less than 48 hours.</p>
          <div className="sec-line reveal" style={{ transitionDelay: "0.3s" }} />
        </div>

        {/* Desktop timeline */}
        <div className="hidden md:grid relative" style={{ gridTemplateColumns: "repeat(4,1fr)", paddingTop: 40 }}>
          {/* Line */}
          <div className="absolute h-0.5 bg-gray-200" style={{ left: 60, right: 60, top: 63, zIndex: 0 }}>
            <div className="h-full rounded-full" style={{ width: "100%", background: "linear-gradient(90deg,var(--accent),var(--coral))" }} />
          </div>

          {STEPS.map((s, i) => (
            <div key={s.title} className="flex flex-col items-center px-3 relative text-center group reveal" style={{ zIndex: 1, transitionDelay: `${i * 0.15}s` }}>
              <div className="mb-6 relative">
                <div className="proc-dot-inner group-hover:scale-110">
                  <i className={`fa-solid ${s.icon} text-2xl`} />
                </div>
                <div className="absolute border-2 border-accent rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping" style={{ inset: -6 }} />
              </div>
              <div className="bg-white border border-gray-200 rounded-2xl p-5 w-full transition-all group-hover:border-accent group-hover:shadow-lg group-hover:-translate-y-1">
                <div className="flex items-center gap-2 justify-center mb-2">
                  <span className="font-mono text-[15px] font-semibold text-accent">{s.hash}</span>
                  {s.branch && <span className="px-1.5 py-0.5 rounded text-[14px] font-mono font-semibold" style={{ background: "rgba(34,197,94,0.08)", color: "#22c55e" }}>{s.branch}</span>}
                </div>
                <h3 className="font-heading font-bold text-prussian text-[22px] mb-1.5">{s.title}</h3>
                <p className="text-gray-500 text-[20px] mb-2" style={{ lineHeight: 1.5 }}>{s.desc}</p>
                <div className="font-mono text-[14px] font-semibold text-gray-400">{s.time}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile vertical */}
        <div className="md:hidden relative pl-8">
          <div className="absolute w-0.5 bg-gray-200" style={{ left: 15, top: 0, bottom: 0 }}>
            <div className="w-full h-full" style={{ background: "linear-gradient(to bottom,var(--accent),var(--coral))" }} />
          </div>
          {STEPS.map((s, i) => (
            <div key={s.title} className="flex gap-4 py-3 relative group reveal" style={{ transitionDelay: `${i * 0.12}s` }}>
              <div className="flex-shrink-0 -ml-8">
                <div className="proc-dot-inner text-xs" style={{ width: 32, height: 32, fontSize: 13 }}>
                  <i className={`fa-solid ${s.icon}`} />
                </div>
              </div>
              <div className="bg-white border border-gray-200 rounded-2xl p-4 flex-1 mb-0 group-hover:border-accent transition-colors">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="font-mono text-[11px] font-semibold text-accent">{s.hash}</span>
                  {s.branch && <span className="px-1.5 py-0.5 rounded text-[10px] font-mono" style={{ background: "rgba(34,197,94,0.08)", color: "#22c55e" }}>{s.branch}</span>}
                </div>
                <h3 className="font-heading font-bold text-prussian text-base mb-1">{s.title}</h3>
                <p className="text-gray-500 text-sm mb-1.5">{s.desc}</p>
                <div className="font-mono text-[10px] text-gray-400">{s.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
