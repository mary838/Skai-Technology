"use client";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "About", href: "/#models" },
    { label: "Services", href: "/#services" },
    { label: "Team", href: "/#team" },
    { label: "Process", href: "/#process" },
    { label: "Why SKAI", href: "/#why" },
  ];

  return (
    <>
      <nav className={`navbar${scrolled ? " scrolled" : ""}`} id="navbar" aria-label="Main navigation">
        <div className="container mx-auto px-8 lg:px-16 max-w-[1600px] flex items-center justify-between">
          <a href="/" className="logo flex-shrink-0 py-2" style={{ position: "relative", display: "inline-block", height: "44px" }}>
            <img
              src="/assets/team/skai_white_text_logo.webp"
              alt="SKAI"
              className="logo-img"
              style={{ height: "44px", width: "auto", display: "block", transition: "opacity 0.4s ease", opacity: scrolled ? 0 : 1, position: "absolute", top: 0, left: 0 }}
            />
            <img
              src="/assets/team/skai_blue_text_logo.webp"
              alt="SKAI"
              className="logo-img"
              style={{ height: "44px", width: "auto", display: "block", transition: "opacity 0.4s ease", opacity: scrolled ? 1 : 0 }}
            />
          </a>

          {/* Desktop nav */}
          <div className="nav-links hidden md:flex items-center gap-8">
            {navLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="nav-link text-[20px] font-medium transition-colors relative group"
                style={{ color: scrolled ? "var(--gray-500)" : undefined }}
              >
                {label}
                <span
                  className="absolute -bottom-0.5 left-0 w-0 h-0.5 group-hover:w-full transition-all duration-300 rounded-full"
                  style={{ background: "linear-gradient(90deg, var(--accent), var(--coral))" }}
                />
              </a>
            ))}

            <a
              href="/game"
              className="nav-game text-[20px] font-semibold flex items-center gap-2"
              style={{ color: "var(--accent)" }}
            >
              <i className="fa-solid fa-gamepad" aria-hidden="true" />
              SKAI Game
            </a>

            <a
              href="/#contact"
              className="nav-cta px-6 py-2.5 rounded-full text-[20px] font-semibold transition-all border"
              style={{
                background: scrolled ? "var(--prussian)" : "rgba(40,55,75,0.85)",
                borderColor: scrolled ? "var(--prussian)" : "rgba(255,255,255,0.18)",
                color: "#fff",
                backdropFilter: "blur(8px)",
              }}
            >
              Start your project
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="menu-toggle md:hidden flex flex-col gap-1.5 p-3"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="block w-5 h-0.5 rounded transition-all"
                style={{ background: scrolled ? "var(--prussian)" : "#fff" }}
              />
            ))}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`mobile-menu${mobileOpen ? " active" : ""}`}>
        <button
          className="absolute right-5 top-4 w-12 h-12 flex items-center justify-center rounded-xl bg-white/10 border border-white/10 text-white"
          onClick={() => setMobileOpen(false)}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M15 5L5 15M5 5l10 10" stroke="white" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>

        <nav className="flex-1 flex flex-col gap-0 pt-24 px-8">
          {navLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="border-b border-white/5 py-5 text-white/70 font-heading text-2xl font-bold hover:text-white transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {label}
            </a>
          ))}
          <a
            href="/game"
            className="border-b border-white/5 py-5 text-white/70 font-heading text-2xl font-bold hover:text-white transition-colors flex items-center gap-3"
            onClick={() => setMobileOpen(false)}
          >
            <i className="fa-solid fa-gamepad" aria-hidden="true" />
            SKAI Game
          </a>
        </nav>

        <a
          href="/#contact"
          className="mx-8 mb-10 py-4 bg-white rounded-full text-center font-bold"
          style={{ color: "var(--prussian)" }}
          onClick={() => setMobileOpen(false)}
        >
          Start your project
        </a>
      </div>
    </>
  );
}
