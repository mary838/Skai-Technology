"use client";
import { useState } from "react";

const PILLARS = [
  {
    num: "01",
    modifier: "pillar--build",
    title: "We Build",
    desc: "From first pixel to production deploy — apps, brands, and experiences your users will love.",
    services: [
      {
        icon: "fa-code",
        title: "Web & Mobile Development",
        desc: "Websites, web apps, and mobile apps — built to perform and scale.",
        tags: ["Web Apps", "Mobile", "E-Commerce", "SaaS"],
      },
      {
        icon: "fa-pen-ruler",
        title: "Design & Branding",
        desc: "Visual identity, product design, and experiences that convert.",
        tags: ["UI/UX", "Brand Identity", "Prototyping"],
      },
    ],
  },
  {
    num: "02",
    modifier: "pillar--scale",
    title: "We Automate & Scale",
    desc: "AI-powered workflows, cloud infrastructure, and systems that grow with you.",
    services: [
      {
        icon: "fa-robot",
        title: "AI & Automation",
        desc: "Intelligent agents, workflows, and integrations that do the work for you.",
        tags: ["AI Agents", "Workflow Automation", "Data"],
      },
      {
        icon: "fa-server",
        title: "DevOps & Cloud",
        desc: "Infrastructure that auto-scales. Deploys that never break.",
        tags: ["Cloud", "CI/CD", "Monitoring"],
      },
    ],
  },
  {
    num: "03",
    modifier: "pillar--protect",
    title: "We Protect & Advise",
    desc: "Security audits, strategic consulting, and training to keep your team ahead.",
    services: [
      {
        icon: "fa-shield-halved",
        title: "Cyber Security",
        desc: "Penetration testing, vulnerability audits, and infrastructure hardening.",
        tags: ["Pen Testing", "Audits", "Compliance"],
      },
      {
        icon: "fa-compass",
        title: "Digital Strategy",
        desc: "Technology roadmaps and consulting aligned with your business goals.",
        tags: ["Consulting", "Tech Audit", "Roadmap"],
      },
      {
        icon: "fa-graduation-cap",
        title: "Tech Training",
        desc: "Bootcamps, workshops, and mentorship. 300+ professionals trained.",
        tags: ["Bootcamps", "Workshops", "Mentorship"],
      },
    ],
  },
];

export default function Services() {
  const [openPillar, setOpenPillar] = useState<number | null>(null);

  const toggle = (i: number) => setOpenPillar(openPillar === i ? null : i);

  return (
    <section className="svc-section sec-light" id="services">
      <div className="container">
        <div className="svc-intro">
          <span className="svc-label">What We Do</span>
          <h2 className="svc-headline">
            We don&apos;t just build software.<br />We build what&apos;s next.
          </h2>
        </div>

        <div className="pillars">
          {PILLARS.map((p, i) => {
            const isOpen = openPillar === i;
            return (
              <div key={i} className={`pillar ${p.modifier}${isOpen ? " expanded" : ""}`}>
                <div
                  className="pillar-head"
                  role="button"
                  tabIndex={0}
                  aria-expanded={isOpen}
                  aria-controls={`pillar-body-${i}`}
                  onClick={() => toggle(i)}
                  onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && toggle(i)}
                >
                  <div className="pillar-num">{p.num}</div>
                  <div className="pillar-info">
                    <h3 className="pillar-title">{p.title}</h3>
                    <p className="pillar-desc">{p.desc}</p>
                  </div>
                  <div className="pillar-toggle">
                    <i className="fa-solid fa-plus" />
                  </div>
                </div>

                <div
                  id={`pillar-body-${i}`}
                  className="pillar-body"
                  role="region"
                >
                  <div className="sub-services">
                    {p.services.map((s, j) => (
                      <div key={j} className="sub-svc" role="button" tabIndex={0}>
                        <div className="sub-svc-icon">
                          <i className={`fa-solid ${s.icon}`} />
                        </div>
                        <div className="sub-svc-content">
                          <h4>{s.title}</h4>
                          <p>{s.desc}</p>
                          <div className="sub-svc-tags">
                            {s.tags.map((t, k) => (
                              <span key={k}>{t}</span>
                            ))}
                          </div>
                        </div>
                        <div className="sub-svc-arrow">
                          <i className="fa-solid fa-arrow-right" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="svc-bottom">
          <p>Not sure what you need?</p>
          <a href="#contact" className="svc-bottom-btn">
            Let&apos;s talk <i className="fa-solid fa-arrow-right" />
          </a>

        </div>
      </div>
    </section>
  );
}
