"use client";
import { useEffect, useState } from "react";

export default function Footer() {
  const [lines, setLines] = useState<boolean[]>([false, false, false, false, false]);

  useEffect(() => {
    [0, 300, 700, 1100, 1600].forEach((delay, i) => {
      setTimeout(() => {
        setLines((prev) => {
          const next = [...prev];
          next[i] = true;
          return next;
        });
      }, delay + 500);
    });
  }, []);

  return (
    <footer style={{ background: "linear-gradient(160deg,#001220,var(--prussian),var(--prussian-mid))", color: "#fff", padding: "80px 0 40px" }}>
      <div className="container mx-auto px-8 lg:px-16 max-w-[1600px]">
        {/* Terminal */}
        <div className="footer-terminal reveal">
          <div className="flex gap-1.5 px-3 py-2 border-b border-white/5">
            {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
              <div key={c} className="w-2 h-2 rounded-full" style={{ background: c }} />
            ))}
          </div>
          <div className="px-4 py-4 font-mono text-xs leading-8" style={{ color: "rgba(255,255,255,0.65)", minHeight: 90 }}>
            {[
              <><span style={{ color: "#22c55e" }}>skai@phnom-penh:~$</span> echo <span style={{ color: "rgba(255,255,255,0.7)" }}>"Thanks for scrolling."</span></>,
              <><span style={{ color: "rgba(255,255,255,0.7)" }}>Thanks for scrolling.</span></>,
              <><span style={{ color: "#22c55e" }}>skai@phnom-penh:~$</span> echo <span style={{ color: "rgba(255,255,255,0.7)" }}>"Let's build something."</span></>,
              <><span style={{ color: "rgba(255,255,255,0.7)" }}>Let's build something.</span></>,
              <><span style={{ color: "#22c55e" }}>skai@phnom-penh:~$</span> <span style={{ animation: "blink 1s step-end infinite", background: "var(--accent-light)", display: "inline-block", height: 12, width: 6, verticalAlign: "middle" }} /></>,
            ].map((line, i) => (
              <div key={i} style={{ opacity: lines[i] ? 1 : 0, transition: "opacity 0.3s" }}>{line}</div>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid mb-16 reveal footer-grid" style={{ transitionDelay: "0.2s" }}>
          <div>
            <div className="mb-4">
              <span className="font-heading font-bold text-xl">
                SK<span style={{ color: "var(--accent-light)" }}>AI</span> TECH
              </span>
            </div>
            <p className="text-sm mb-5" style={{ color: "rgba(255,255,255,0.65)", lineHeight: 1.7, maxWidth: 280 }}>
              We empower business growth with technology that boosts efficiency, drives clarity, and delivers real impact.
            </p>
            <div className="flex gap-2">
              {[
                { icon: "fa-linkedin-in", href: "https://www.linkedin.com/company/skai-technology-cambodia" },
                { icon: "fa-github", href: "https://github.com/skaitechnology" },
                { icon: "fa-x-twitter", href: "https://x.com/skaitech" },
              ].map((s) => (
                <a key={s.icon} href={s.href} target="_blank" rel="noopener noreferrer"
                  className="w-11 h-11 flex items-center justify-center rounded-xl text-sm transition-all border hover:bg-accent hover:border-accent hover:text-white hover:-translate-y-0.5"
                  style={{ background: "rgba(255,255,255,0.06)", borderColor: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.65)" }}>
                  <i className={`fa-brands ${s.icon}`} />
                </a>
              ))}
            </div>
          </div>

          {[
            {
              heading: "Company",
              links: [
                { label: "About Us", href: "/#models" },
                { label: "Team", href: "/#team" },
                { label: "Careers", href: "mailto:contact@skaitechnology.com" },
                { label: "Contact", href: "/#contact" },
              ],
            },
            {
              heading: "Services",
              links: [
                { label: "Web Development", href: "/#services" },
                { label: "Mobile Apps", href: "/#services" },
                { label: "AI & Automation", href: "/#services" },
                { label: "Tech Training", href: "/#services" },
              ],
            },
            {
              heading: "Legal",
              links: [
                { label: "Privacy Policy", href: "/privacy-policy" },
                { label: "Terms of Service", href: "/terms" },
              ],
            },
            {
              heading: "Connect",
              links: [
                { label: "kevin.sabbe@skaitechnology.com", href: "mailto:kevin.sabbe@skaitechnology.com" },
                { label: "aurelien@skaitechnology.com", href: "mailto:aurelien@skaitechnology.com" },
              ],
            },
          ].map((col) => (
            <div key={col.heading}>
              <h4 className="text-[11px] font-bold uppercase tracking-[2px] mb-5" style={{ color: "rgba(255,255,255,0.5)" }}>{col.heading}</h4>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="text-sm transition-colors hover:text-white" style={{ color: "rgba(255,255,255,0.65)", wordBreak: "break-all" }}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5 reveal" style={{ transitionDelay: "0.3s" }}>
          <p className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>© 2026 SKAI Technology. All rights reserved.</p>
          <div className="flex gap-6 mt-3 md:mt-0">
            {["Privacy Policy", "Terms of Service"].map((l) => (
              <a key={l} href={`/${l.toLowerCase().replace(/ /g, "-")}`} className="text-xs transition-colors hover:text-white" style={{ color: "rgba(255,255,255,0.5)" }}>
                {l}
              </a>
            ))}
          </div>
        </div>

        {/* Watermark */}
        <div className="text-center mt-14 font-heading font-black select-none pointer-events-none"
          style={{ fontSize: "clamp(40px,8vw,90px)", color: "rgba(255,255,255,0.03)", letterSpacing: -4, lineHeight: 1 }}>
          SKAI TECHNOLOGY
        </div>
      </div>
    </footer>
  );
}
