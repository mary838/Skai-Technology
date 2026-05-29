"use client";
import { useState } from "react";

const TABS = [
  {
    num: "01",
    icon: "fa-comments",
    title: "Consulting",
    subtitle: "Expert guidance, your pace",
    desc: "We support and advise clients on technology strategy, architecture decisions, and digital transformation.",
    feats: ["Technical audits & architecture review", "Technology roadmap planning", "CTO-as-a-service", "AI readiness assessment"],
    badge: "Expert guidance, your pace",
    badgeIcon: "fa-handshake",
  },
  {
    num: "02",
    icon: "fa-rocket",
    title: "Project-Based Delivery",
    subtitle: "From idea to production",
    desc: "We build everything from proof of concept and MVP to large-scale software — end to end.",
    feats: ["POC & MVP development", "Full-stack product builds", "AI & automation solutions", "Enterprise-scale systems"],
    badge: "From idea to production",
    badgeIcon: "fa-cube",
  },
  {
    num: "03",
    icon: "fa-users",
    title: "Staff Augmentation",
    subtitle: "Your team, supercharged",
    desc: "We hire and provide a dedicated team for your project in less than 48 hours — fully integrated.",
    feats: ["Team ready in <48 hours", "Developers, designers, PMs", "Seamless integration", "Flexible scaling up or down"],
    badge: "Your team, supercharged",
    badgeIcon: "fa-bolt",
  },
];

export default function BusinessModels() {
  const [active, setActive] = useState(0);
  const tab = TABS[active] ?? TABS[0];

  return (
    <section className="bm-section sec-light py-24" id="models">
      <div className="container mx-auto px-8 lg:px-16 max-w-[1600px]">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="text-accent text-[17px] font-bold uppercase tracking-[3px] block mb-3 reveal">How We Work</span>
          <h2 className="font-heading font-bold text-prussian mb-3 reveal bm-title" style={{ lineHeight: 1.1, transitionDelay: "0.1s" }}>
            Three ways to build with SKAI.
          </h2>
          <p className="text-gray-500 bm-desc mx-auto max-w-md reveal" style={{ lineHeight: 1.6, transitionDelay: "0.2s" }}>
            Whether you need strategic advice, a product built from scratch, or an entire team — we adapt to your business.
          </p>
        </div>

        {/* Desktop layout */}
        <div className="bm-layout hidden md:grid reveal" style={{ transitionDelay: "0.3s" }}>
          {/* Tabs */}
          <div className="bg-gray-50 border-r border-gray-200 flex flex-col" role="tablist">
            {TABS.map((t, i) => (
              <button
                key={t.title}
                role="tab"
                aria-selected={active === i}
                onClick={() => setActive(active === i ? -1 : i)}
                className={`bm-tab ${active === i ? "active" : ""}`}
              >
                <div className="text-xs font-mono font-semibold" style={{ color: active === i ? "var(--accent)" : "var(--gray-300)", minWidth: 20 }}>{t.num}</div>
                <div className="flex-1">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm mb-2 border transition-all ${active === i ? "bg-prussian border-prussian text-white" : "bg-gray-100 border-gray-200 text-prussian"}`}>
                    <i className={`fa-solid ${t.icon}`} />
                  </div>
                  <h3 className="text-prussian text-[20px] font-bold mb-0.5">{t.title}</h3>
                  <p className="text-gray-400 text-[17px] font-medium">{t.subtitle}</p>
                </div>
                <div className={`text-xs transition-all ${active === i ? "text-accent opacity-100" : "text-gray-300 opacity-0 -translate-x-1"}`}>
                  <i className="fa-solid fa-arrow-right" />
                </div>
              </button>
            ))}
          </div>

          {/* Panel */}
          {active !== -1 && (
            <div className="p-11">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-prussian flex items-center justify-center text-white text-xl">
                  <i className={`fa-solid ${tab.icon}`} />
                </div>
                <h3 className="font-heading text-prussian font-bold text-[34px]">{tab.title}</h3>
              </div>
              <p className="text-gray-500 text-[20px] mb-7" style={{ lineHeight: 1.7, maxWidth: 480 }}>{tab.desc}</p>
              <ul className="mb-6 space-y-0">
                {tab.feats.map((f) => (
                  <li key={f} className="flex items-center gap-3 py-2.5 border-b border-gray-100 text-[20px] font-medium text-gray-600">
                    <div className="w-5 h-5 rounded-full flex items-center justify-center text-accent text-xs flex-shrink-0" style={{ background: "rgba(176,32,69,0.06)" }}>
                      <i className="fa-solid fa-check" />
                    </div>
                    {f}
                  </li>
                ))}
              </ul>
              <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-[20px] font-bold text-prussian border border-gray-200 bg-gray-50">
                <i className={`fa-solid ${tab.badgeIcon} text-accent text-xs`} />
                {tab.badge}
              </div>
            </div>
          )}
        </div>

        {/* Mobile accordion */}
        <div className="md:hidden space-y-3">
          {TABS.map((t, i) => (
            <div key={t.title} className={`border rounded-2xl overflow-hidden transition-all ${active === i ? "border-prussian" : "border-gray-200"}`}>
              <button
                className="w-full flex items-center gap-3 p-5 text-left"
                onClick={() => setActive(active === i ? -1 : i)}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-base border flex-shrink-0 transition-all ${active === i ? "bg-prussian border-prussian text-white" : "bg-gray-50 border-gray-200 text-prussian"}`}>
                  <i className={`fa-solid ${t.icon}`} />
                </div>
                <div className="flex-1">
                  <h3 className="text-prussian text-sm font-bold">{t.title}</h3>
                  <p className="text-gray-400 text-xs">{t.subtitle}</p>
                </div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center border text-sm transition-all ${active === i ? "bg-prussian border-prussian text-white rotate-45" : "bg-gray-50 border-gray-200 text-prussian"}`}>
                  <i className="fa-solid fa-plus" />
                </div>
              </button>
              {active === i && (
                <div className="px-5 pb-5">
                  <p className="text-gray-500 text-sm mb-4">{t.desc}</p>
                  <ul className="space-y-0 mb-4">
                    {t.feats.map((f) => (
                      <li key={f} className="flex items-center gap-3 py-2 border-b border-gray-100 text-sm text-gray-600">
                        <div className="w-5 h-5 rounded-full flex items-center justify-center text-accent text-xs flex-shrink-0" style={{ background: "rgba(176,32,69,0.06)" }}>
                          <i className="fa-solid fa-check" />
                        </div>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
