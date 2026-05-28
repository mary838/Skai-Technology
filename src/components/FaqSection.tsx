"use client";
import { useState } from "react";

const FAQS = [
  { q: "How fast can you start my project?", a: "Your project kicks off in less than 48 hours. Once we align on scope and objectives, we assign a dedicated team immediately." },
  { q: "What's your pricing model?", a: "We offer three flexible models: fixed-price for well-defined scopes, time-and-materials for evolving projects, and monthly retainers for ongoing partnerships." },
  { q: "Do you sign NDAs?", a: "Absolutely. We sign NDAs before any discovery call. Your intellectual property, business logic, and data are always fully protected." },
  { q: "What technologies do you work with?", a: "React, Next.js, Nuxt, Flutter, React Native, Node.js, Python, Django, AWS, GCP, Docker, Kubernetes, PostgreSQL, MongoDB, and more." },
  { q: "Can you scale the team up or down?", a: "Yes. Our staff augmentation model lets you add or reduce team members flexibly without long-term commitments." },
  { q: "Do you handle both design and development?", a: "Yes. We have dedicated UX/UI designers and full-stack developers working together under one roof." },
  { q: "What industries have you worked with?", a: "Fintech, healthtech, e-commerce, logistics, SaaS, education, and real estate." },
  { q: "How do you handle project communication?", a: "We use 2-week sprint cycles with live demos, daily standups for active projects, and async updates via Slack, Notion, or your preferred tools. You always know exactly where your project stands." },
  { q: "What happens after the project launches?", a: "We offer post-launch support packages including monitoring, bug fixes, performance tuning, and iterative feature development. We don't disappear after deployment — we stay with you." },
  { q: "Can I see examples of your previous work?", a: "Yes! Check out our portfolio section above, or request a detailed case study during our discovery call. We're happy to share references and walk you through real client outcomes." }
];

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(null);
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [question, setQuestion] = useState("");
  const [consent, setConsent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section className="py-16 lg:py-28" id="faq" style={{ background: "var(--off-white)" }}>
      <div className="mx-auto max-w-4xl px-8 lg:px-16">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[3px] text-prussian mb-3 reveal">
            <i className="fa-solid fa-circle-question" /> FAQ
          </div>
          <h2 className="font-heading font-bold text-prussian mb-2 reveal faq-title" style={{ transitionDelay: "0.1s" }}>Got questions?</h2>
          <p className="text-gray-500 reveal" style={{ transitionDelay: "0.2s" }}>Everything you need to know before we start building together.</p>
        </div>

        <div className="mb-10">
          {FAQS.map((f, i) => (
            <div key={f.q} className="border-b border-gray-200 reveal" style={{ transitionDelay: `${i * 0.07}s` }}>
              <button
                className="faq-btn font-heading"
                aria-expanded={open === i}
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="flex-1 text-prussian font-semibold text-base lg:text-[22px] text-left">{f.q}</span>
                <i className={`fa-solid ${open === i ? "fa-minus text-accent" : "fa-plus text-gray-400"} w-5 text-sm`} />
              </button>
              {open === i && (
                <div className="pb-5">
                  <p className="text-gray-500 text-sm lg:text-[20px]" style={{ lineHeight: 1.7 }}>{f.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Ask box */}
        <div className="bg-white border border-gray-200 rounded-2xl p-5 lg:p-8 text-center reveal" style={{ transitionDelay: "0.3s" }}>
          <h3 className="font-heading font-bold text-prussian text-xl lg:text-[25px] mb-1">Can't find your answer?</h3>
          <p className="text-gray-500 text-sm lg:text-[20px] mb-5">Send us your question and we'll get back to you within 24 hours.</p>

          {sent ? (
            <div className="flex flex-col items-center gap-2 py-4">
              <i className="fa-solid fa-circle-check text-green-500 text-3xl mb-1" />
              <strong className="text-prussian text-sm">Message sent!</strong>
              <span className="text-gray-500 text-xs">We'll get back to you within 24 hours.</span>
            </div>
          ) : (
            <form className="flex flex-col gap-2.5 max-w-md mx-auto text-left" onSubmit={handleSubmit}>
              <input
                value={name} onChange={(e) => setName(e.target.value)}
                type="text" placeholder="Your name" required
                className="w-full px-3.5 py-3 rounded-lg border border-gray-200 bg-gray-50 text-prussian text-[20px] outline-none focus:border-accent transition-colors"
              />
              <input
                value={email} onChange={(e) => setEmail(e.target.value)}
                type="email" placeholder="Your email" required
                className="w-full px-3.5 py-3 rounded-lg border border-gray-200 bg-gray-50 text-prussian text-[20px] outline-none focus:border-accent transition-colors"
              />
              <textarea
                value={question} onChange={(e) => setQuestion(e.target.value)}
                placeholder="Your question..." rows={3} required
                className="w-full px-3.5 py-3 rounded-lg border border-gray-200 bg-gray-50 text-prussian text-[20px] outline-none focus:border-accent transition-colors resize-none"
              />
              <label className="flex items-start gap-2 text-[17px] text-gray-500 cursor-pointer">
                <input type="checkbox" required checked={consent} onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 flex-shrink-0 w-4 h-4 accent-accent" style={{ accentColor: "var(--accent)" }} />
                <span>I agree to the <a href="/privacy-policy" className="text-accent underline">Privacy Policy</a></span>
              </label>
              <button type="submit" className="self-center px-6 py-3 rounded-full text-white text-[20px] font-semibold transition-all hover:opacity-90"
                style={{ background: "var(--accent)" }}>
                Send question
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
