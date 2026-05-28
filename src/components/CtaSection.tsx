"use client";
import { useState } from "react";

export default function CtaSection() {
  const [form, setForm] = useState({ type: "", first: "", last: "", company: "", email: "", message: "", consent: false });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setSuccess(true);
  };

  return (
    <section className="grain relative overflow-hidden py-24" id="contact"
      style={{ background: "linear-gradient(135deg,var(--prussian-deep),var(--prussian))", color: "#fff" }}>
      {/* Grid pattern */}
      <div className="absolute inset-0" style={{
        backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.02) 1px, transparent 0)",
        backgroundSize: "40px 40px"
      }} />
      {/* Glow */}
      <div className="absolute rounded-full" style={{
        width: 700, height: 700, left: "50%", top: "50%",
        animation: "breathe 8s ease-in-out infinite",
        background: "radial-gradient(circle, rgba(176,32,69,0.08) 0, transparent 70%)"
      }} />
      {/* Rocket decoration */}
      <div className="absolute text-7xl opacity-[0.03] pointer-events-none" style={{ right: "5%", top: "10%", animation: "rocketBob 6s ease-in-out infinite" }}>🚀</div>

      <div className="container mx-auto px-6 lg:px-8 max-w-7xl relative" style={{ zIndex: 1 }}>
        <div className="grid cta-grid">
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 text-[17px] font-bold uppercase tracking-[3px] mb-5" style={{ color: "var(--accent-light)" }}>
              <i className="fa-solid fa-paper-plane" /> Let's Build
            </div>
            <h2 className="font-heading font-bold text-white mb-4 cta-title">
              Your project starts<br />in{" "}
              <span className="gradient-text typed-text">less than 48 hours</span>.
            </h2>
            <p className="mb-8 text-[20px]" style={{ color: "rgba(255,255,255,0.6)", lineHeight: 1.7, maxWidth: 420 }}>
              Tell us about your project and we'll assemble a dedicated team that understands your goals.
            </p>

            <div className="flex flex-col gap-4 mb-8">
              {[
                { n: "1", label: "Select your services & project details" },
                { n: "2", label: <>Get an <strong style={{ color: "var(--accent-light)" }}>instant estimate</strong></> },
                { n: "3", label: <>Receive your detailed quote <strong style={{ color: "var(--accent-light)" }}>(&lt;48h)</strong></> },
              ].map((s) => (
                <div key={s.n} className="flex items-center gap-3.5 group cursor-default transition-transform hover:translate-x-1.5">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-mono text-sm font-bold border transition-all group-hover:bg-accent group-hover:border-accent"
                    style={{ background: "rgba(255,255,255,0.06)", borderColor: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.6)" }}>
                    {s.n}
                  </div>
                  <p className="text-[20px]" style={{ color: "rgba(255,255,255,0.55)" }}>{s.label}</p>
                </div>
              ))}
            </div>

            <a href="https://calendly.com/kevin-sabbe-skaitechnology/30min" target="_blank" rel="noopener noreferrer"
              className="calendly-cta inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-sm text-white relative overflow-hidden"
              style={{ background: "linear-gradient(135deg,#b02045,#d4325a)", textDecoration: "none" }}>
              <span className="w-2 h-2 rounded-full bg-green-400 absolute -top-0.5 -right-0.5" style={{ animation: "pulseDot 2s infinite" }} />
              <i className="fa-solid fa-calendar-check text-xs" />
              Book your 30-min call now
              <i className="fa-solid fa-arrow-right text-xs" />
            </a>
          </div>

          {/* Right — Form */}
          <div className="rounded-2xl p-6 lg:p-10" style={{ backdropFilter: "blur(20px)", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)" }}>
            <h3 className="font-heading font-bold text-white text-[28px] mb-2 text-center">Get in Touch</h3>
            <p className="text-center text-[20px] mb-6" style={{ color: "rgba(255,255,255,0.55)" }}>
              Ready to transform your business? Get in touch with us today.
            </p>

            {success ? (
              <div className="flex items-center gap-3.5 p-4 rounded-xl border" style={{ background: "rgba(34,197,94,0.15)", borderColor: "rgba(34,197,94,0.3)" }}>
                <i className="fa-solid fa-circle-check text-green-400 text-2xl flex-shrink-0" />
                <div>
                  <strong className="block text-green-400 text-sm mb-0.5">Message sent!</strong>
                  <span className="text-xs" style={{ color: "rgba(255,255,255,0.7)" }}>We'll get back to you within 48 hours.</span>
                </div>
              </div>
            ) : (
              <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                {/* Type */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[17px] font-semibold" style={{ color: "rgba(255,255,255,0.85)" }}>I am a *</label>
                  <select required value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl border text-black text-[20px] outline-none appearance-none cursor-pointer"
                    style={{ background: "rgba(255,255,255,0.08)", borderColor: "rgba(255,255,255,0.15)", WebkitAppearance: "none" }}>
                    <option value="" disabled style={{ color: "#111" }}>Select your type</option>
                    <option value="client" style={{ color: "#111" }}>Client</option>
                    <option value="partner" style={{ color: "#111" }}>Partner</option>
                    <option value="investor" style={{ color: "#111" }}>Investor</option>
                    <option value="other" style={{ color: "#111" }}>Other</option>
                  </select>
                </div>

                {/* Names */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {[
                    { id: "first", label: "First Name *", placeholder: "John", key: "first" as const },
                    { id: "last", label: "Last Name *", placeholder: "Doe", key: "last" as const },
                  ].map((f) => (
                    <div key={f.id} className="flex flex-col gap-1.5">
                      <label className="text-[17px] font-semibold" style={{ color: "rgba(255,255,255,0.85)" }}>{f.label}</label>
                      <input type="text" placeholder={f.placeholder} required value={form[f.key]}
                        onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-xl border text-white text-[20px] outline-none placeholder-white/50"
                        style={{ background: "rgba(255,255,255,0.08)", borderColor: "rgba(255,255,255,0.15)" }} />
                    </div>
                  ))}
                </div>

                {/* Company */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[17px] font-semibold" style={{ color: "rgba(255,255,255,0.85)" }}>Company Name *</label>
                  <input type="text" placeholder="ACME Corp" required value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl border text-white text-[20px] outline-none placeholder-white/50"
                    style={{ background: "rgba(255,255,255,0.08)", borderColor: "rgba(255,255,255,0.15)" }} />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[17px] font-semibold" style={{ color: "rgba(255,255,255,0.85)" }}>Email *</label>
                  <input type="email" placeholder="john@example.com" required value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl border text-white text-[20px] outline-none placeholder-white/50"
                    style={{ background: "rgba(255,255,255,0.08)", borderColor: "rgba(255,255,255,0.15)" }} />
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[17px] font-semibold" style={{ color: "rgba(255,255,255,0.85)" }}>How can we help you?</label>
                  <textarea placeholder="Tell us about your project..." rows={4} value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl border text-white text-[20px] outline-none resize-none placeholder-white/50"
                    style={{ background: "rgba(255,255,255,0.08)", borderColor: "rgba(255,255,255,0.15)" }} />
                </div>

                {/* Consent */}
                <label className="flex items-start gap-2.5 cursor-pointer text-[17px]" style={{ color: "rgba(255,255,255,0.75)" }}>
                  <input type="checkbox" required checked={form.consent}
                    onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                    className="mt-0.5 flex-shrink-0 w-4 h-4" style={{ accentColor: "var(--accent)" }} />
                  <span>I agree to the <a href="/privacy-policy" className="underline" style={{ color: "var(--accent-light)" }}>Privacy Policy</a> and consent to my data being processed.</span>
                </label>

                {/* Submit */}
                <button type="submit" disabled={loading}
                  className="cta-form-btn w-full flex items-center justify-center gap-2.5 py-4 rounded-full font-bold text-prussian text-[20px] transition-all hover:-translate-y-1 disabled:opacity-70"
                  style={{ background: "#fff", marginTop: 8 }}>
                  {loading ? <><i className="fa-solid fa-spinner fa-spin" /> Sending...</> : <>Send Message <i className="fa-solid fa-arrow-right text-xs" /></>}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
