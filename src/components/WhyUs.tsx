"use client";
import { Fragment, useState } from "react";

const CARDS = [
  {
    problem: {
      icon: "fa-user-slash",
      title: "No technical team",
      desc: "You need developers but hiring takes months and costs a fortune.",
    },
    solution: {
      icon: "fa-users",
      title: "Dedicated SKAI squad",
      desc: "Full-stack team embedded in your workflow — designers, devs, and PMs.",
      metric: { value: "<48h", label: "Team deployed" },
    },
  },
  {
    problem: {
      icon: "fa-hourglass-half",
      title: "Slow time to market",
      desc: "Features take months. Competitors ship faster while you wait.",
    },
    solution: {
      icon: "fa-rocket",
      title: "Sprint-based delivery",
      desc: "Live demos every 2 weeks. Your product evolves in real time.",
      metric: { value: "2 weeks", label: "Per sprint cycle" },
    },
  },
  {
    problem: {
      icon: "fa-eye-slash",
      title: "Unclear costs",
      desc: "Hidden fees, scope creep, and invoices that don't match the quote.",
    },
    solution: {
      icon: "fa-receipt",
      title: "Transparent pricing",
      desc: "Fixed scope, clear milestones, and no surprises. You see every dollar.",
      metric: { value: "100%", label: "Cost transparency" },
    },
  },
  {
    problem: {
      icon: "fa-bug",
      title: "Tech debt",
      desc: "Fragile code, no tests, deployments that break production.",
    },
    solution: {
      icon: "fa-shield-check",
      title: "Clean architecture",
      desc: "Tested, documented, CI/CD-ready from day one. Code you can build on.",
      metric: { value: "Day 1", label: "CI/CD pipeline" },
    },
  },
];

const TRUST = [
  { num: "98%", label: "Client retention across all engagements" },
  { num: "<48h", label: "From first call to team assigned" },
  { num: "0", label: "Hidden fees. Ever." },
];

function FlipCard({ card }: { card: (typeof CARDS)[number] }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className={`why-card${flipped ? " flipped" : ""}`}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && setFlipped(true)}
      onKeyUp={(e) => e.key === "Enter" && setFlipped(false)}
    >
      {/* Front */}
      <div className="why-card-face why-front">
        <div className="why-card-badge pain-badge">Problem</div>
        <div className="why-card-icon pain-icon">
          <i className={`fa-solid ${card.problem.icon}`} />
        </div>
        <h3>{card.problem.title}</h3>
        <p>{card.problem.desc}</p>
        <div className="why-card-bottom">
          <span className="why-card-hint desktop-only">
            <i className="fa-solid fa-arrow-right" /> Hover for solution
          </span>
          <button
            className="why-card-flip-btn mobile-only"
            onClick={() => setFlipped(true)}
          >
            See solution <i className="fa-solid fa-arrow-right" />
          </button>
        </div>
      </div>

      {/* Back */}
      <div className="why-card-face why-back">
        <div className="why-card-badge soln-badge">SKAI Solution</div>
        <div className="why-card-icon soln-icon">
          <i className={`fa-solid ${card.solution.icon}`} />
        </div>
        <h3>{card.solution.title}</h3>
        <p>{card.solution.desc}</p>
        <div className="why-card-metric">
          <span className="metric-value">{card.solution.metric.value}</span>
          <span className="metric-label">{card.solution.metric.label}</span>
        </div>
        <button
          className="why-card-back-btn mobile-only"
          onClick={() => setFlipped(false)}
        >
          <i className="fa-solid fa-rotate-left" /> Flip back
        </button>
      </div>
    </div>
  );
}

export default function WhyUs() {
  return (
    <section className="sec-light" id="why" style={{ padding: "100px 0 80px" }}>
      <div className="container">
        <div className="why-header">
          <span className="why-label">Why SKAI</span>
          <h2 className="why-title">
            Your challenges.
            <br />
            Our answers.
          </h2>
          <p className="why-desc">
            Every pain point has a SKAI solution. We turn blockers into breakthroughs.
          </p>
        </div>

        <div className="why-cards">
          {CARDS.map((card, i) => (
            <FlipCard key={i} card={card} />
          ))}
        </div>

        <div className="why-trust">
          {TRUST.map((t, i) => (
            <Fragment key={i}>
              <div className="why-trust-stat">
                <div className="why-trust-num">{t.num}</div>
                <div className="why-trust-label">{t.label}</div>
              </div>
              {i < TRUST.length - 1 && <div className="why-trust-divider" />}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
