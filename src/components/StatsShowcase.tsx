"use client";
import { useEffect, useRef, useState } from "react";

const STATS = [
  { value: 25, suffix: "+", label: "Products Shipped" },
  { value: 30, suffix: "+", label: "Clients Supported" },
  { value: 300, suffix: "+", label: "Professionals Trained" },
  { value: 48, prefix: "<", suffix: "h", label: "Project Kickoff" },
];

const HIGHLIGHTS = [
  { icon: "fa-shield-halved", text: "98% client retention rate" },
  { icon: "fa-clock", text: "2-week sprint cycles with live demos" },
  { icon: "fa-globe", text: "Serving clients across 5+ countries" },
];

function Counter({ target, prefix = "", suffix = "" }: { target: number; prefix?: string; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        let start = 0;
        const duration = 1500;
        const step = target / (duration / 16);
        const timer = setInterval(() => {
          start += step;
          if (start >= target) { setCount(target); clearInterval(timer); }
          else setCount(Math.floor(start));
        }, 16);
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{prefix}{count}{suffix}</span>;
}

export default function StatsShowcase() {
  return (
    <section className="stats-section" id="stats">
      <div className="container mx-auto px-8 lg:px-16 max-w-[1600px] relative" style={{ zIndex: 1 }}>
        <div className="text-center mb-14">
          <span className="block text-xs font-bold uppercase tracking-[3px] mb-3 reveal" style={{ color: "var(--accent-light)" }}>
            Our Impact
          </span>
          <h2 className="font-heading font-bold text-white reveal" style={{ fontSize: "clamp(38px,4.5vw,58px)", letterSpacing: -1.5, lineHeight: 1.1, transitionDelay: "0.15s" }}>
            Numbers that speak for themselves.
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 mb-12 relative">
          {STATS.map((s, i) => (
            <div key={s.label} className="text-center py-10 px-6 relative reveal-scale" style={{ transitionDelay: `${i * 0.1}s` }}>
              {i < 3 && (
                <div className="stat-divider absolute right-0 top-1/4 bottom-1/4 w-px" style={{ background: "rgba(255,255,255,0.08)" }} />
              )}
              <div className="stat-value font-heading">
                <Counter target={s.value} prefix={s.prefix} suffix={s.suffix} />
              </div>
              <div className="text-sm font-semibold tracking-wide" style={{ opacity: 0.5 }}>{s.label}</div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-4 justify-center">
          {HIGHLIGHTS.map((h, i) => (
            <div key={h.text} className="flex items-center gap-2.5 px-5 py-3 rounded-full border transition-all hover:border-white/20 reveal"
              style={{ background: "rgba(255,255,255,0.05)", borderColor: "rgba(255,255,255,0.06)", transitionDelay: `${0.3 + i * 0.1}s` }}>
              <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-xs"
                style={{ background: "rgba(176,32,69,0.2)", color: "var(--accent-light)" }}>
                <i className={`fa-solid ${h.icon}`} />
              </div>
              <span className="text-sm font-semibold whitespace-nowrap" style={{ opacity: 0.7 }}>{h.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
