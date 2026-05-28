"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText);

const TYPED_WORDS = ["real growth.", "real results.", "real impact.", "the future."];

const SKY_STARS = [
  { top: '7%',  delay: '0s',  flyDur: '28s', twinkDur: '2.5s', size: 10 },
  { top: '14%', delay: '5s',  flyDur: '32s', twinkDur: '3.0s', size: 8  },
  { top: '24%', delay: '10s', flyDur: '24s', twinkDur: '2.0s', size: 10 },
  { top: '38%', delay: '3s',  flyDur: '30s', twinkDur: '3.5s', size: 8  },
  { top: '50%', delay: '15s', flyDur: '26s', twinkDur: '2.2s', size: 10 },
  { top: '62%', delay: '8s',  flyDur: '35s', twinkDur: '2.8s', size: 8  },
  { top: '73%', delay: '20s', flyDur: '22s', twinkDur: '3.2s', size: 10 },
  { top: '83%', delay: '2s',  flyDur: '29s', twinkDur: '2.6s', size: 8  },
  { top: '90%', delay: '12s', flyDur: '27s', twinkDur: '3.1s', size: 10 },
  { top: '18%', delay: '25s', flyDur: '33s', twinkDur: '2.4s', size: 8  },
];

const SKY_PLANES = [
  { top: '10%', delay: '0s',  dur: '16s' },
  { top: '22%', delay: '7s',  dur: '20s' },
  { top: '33%', delay: '2s',  dur: '14s' },
  { top: '45%', delay: '11s', dur: '18s' },
  { top: '56%', delay: '17s', dur: '22s' },
  { top: '67%', delay: '4s',  dur: '17s' },
  { top: '76%', delay: '13s', dur: '19s' },
  { top: '85%', delay: '9s',  dur: '15s' },
  { top: '28%', delay: '21s', dur: '21s' },
  { top: '52%', delay: '26s', dur: '23s' },
];

const SKY_CLOUDS = [
  { top: '13%', delay: '0s',  dur: '48s', size: 44 },
  { top: '40%', delay: '18s', dur: '58s', size: 60 },
  { top: '65%', delay: '8s',  dur: '52s', size: 52 },
  { top: '80%', delay: '32s', dur: '62s', size: 40 },
];

export default function Hero() {
  const [typedWord, setTypedWord] = useState(TYPED_WORDS[0]);
  const [wordIdx, setWordIdx] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const orbitalRef = useRef<HTMLCanvasElement>(null);
  const wordRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setWordIdx((i) => {
        const next = (i + 1) % TYPED_WORDS.length;
        setTypedWord(TYPED_WORDS[next]);
        return next;
      });
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setShowResult(true), 1800);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!wordRef.current) return;
    const split = SplitText.create(wordRef.current, { type: "words" });
    const tween = gsap.from(split.words, {
      x: "random(-100, 100)",
      y: "random(-100, 100)",
      opacity: 0,
      duration: 0.5,
      stagger: 0.1,
      ease: "power3.out",
      onComplete: () => split.revert(),
    });
    return () => { tween.kill(); };
  }, [typedWord]);

  // Orbital animation
  useEffect(() => {
    const canvas = orbitalRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const W = 660, H = 820;
    canvas.width = W;
    canvas.height = H;
    // Orbital sits near the top
    const cx = W / 2, cy = H * 0.19;

    const stars = Array.from({ length: 160 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.4 + 0.2,
      alpha: Math.random() * 0.6 + 0.2,
      phase: Math.random() * Math.PI * 2,
    }));

    // 3D sphere dot cloud using Fibonacci distribution
    const sphereCx = W * 0.52, sphereCy = H * 0.50;
    const sphereR = 225;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const sphereDots = Array.from({ length: 460 }, (_, i) => {
      const ny = 1 - (i / 459) * 2;
      const rxy = Math.sqrt(Math.max(0, 1 - ny * ny));
      const theta = goldenAngle * i;
      return {
        nx: Math.cos(theta) * rxy,
        ny,
        nz: Math.sin(theta) * rxy,
        r: Math.random() * 1.8 + 0.6,
        alpha: Math.random() * 0.5 + 0.35,
        phase: Math.random() * Math.PI * 2,
      };
    });

    const orbits = [
      { rx: 110, ry: 36,  tilt:  0.28, speed: 0.70, color: "#ff6688", r: 7,  phase: 0 },
      { rx: 175, ry: 58,  tilt:  0.14, speed: 0.42, color: "#f03258", r: 11, phase: 1.5 },
      { rx: 175, ry: 58,  tilt:  0.14, speed: 0.42, color: "#9966ff", r: 6,  phase: 4.2 },
      { rx: 250, ry: 82,  tilt: -0.18, speed: 0.25, color: "#f04868", r: 13, phase: 3.1 },
    ];

    let t = 0;
    let raf: number;

    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      t += 0.009;

      // Stars
      stars.forEach((s) => {
        const a = s.alpha * (0.6 + 0.4 * Math.sin(s.phase + t * 0.6));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${a})`;
        ctx.fill();
      });

      // 3D globe — slow Y-axis rotation
      const rotY = t * 0.07;
      const cosRY = Math.cos(rotY), sinRY = Math.sin(rotY);
      sphereDots.forEach((d) => {
        const x3 = d.nx * cosRY + d.nz * sinRY;
        const y3 = d.ny;
        const z3 = -d.nx * sinRY + d.nz * cosRY;
        const depth = (z3 + 1) / 2;
        const px = sphereCx + x3 * sphereR;
        const py = sphereCy + y3 * sphereR * 0.95;
        const a = d.alpha * (0.08 + 0.92 * depth) * (0.7 + 0.3 * Math.sin(d.phase + t * 0.4));
        const dotR = d.r * (0.3 + 0.7 * depth);
        ctx.beginPath();
        ctx.arc(px, py, dotR, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(210,230,255,${a})`;
        ctx.fill();
      });

      // Nebula glow behind orbital
      const nebula = ctx.createRadialGradient(cx, cy, 0, cx, cy, 260);
      nebula.addColorStop(0,   "rgba(200,30,70,0.20)");
      nebula.addColorStop(0.4, "rgba(150,20,55,0.08)");
      nebula.addColorStop(1,   "rgba(100,10,40,0)");
      ctx.beginPath();
      ctx.arc(cx, cy, 260, 0, Math.PI * 2);
      ctx.fillStyle = nebula;
      ctx.fill();

      // Orbit rings
      orbits.forEach((o) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(o.tilt);
        ctx.beginPath();
        ctx.ellipse(0, 0, o.rx, o.ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(255,255,255,0.09)";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      });

      // Halo glow
      const halo = ctx.createRadialGradient(cx, cy, 0, cx, cy, 120);
      halo.addColorStop(0,    "rgba(255,200,200,0.9)");
      halo.addColorStop(0.12, "rgba(255,80,120,0.8)");
      halo.addColorStop(0.38, "rgba(210,30,70,0.4)");
      halo.addColorStop(1,    "rgba(180,20,60,0)");
      ctx.beginPath();
      ctx.arc(cx, cy, 120, 0, Math.PI * 2);
      ctx.fillStyle = halo;
      ctx.fill();

      // Core star
      const core = ctx.createRadialGradient(cx - 6, cy - 6, 0, cx, cy, 24);
      core.addColorStop(0,   "rgba(255,248,240,1)");
      core.addColorStop(0.4, "rgba(255,140,160,0.95)");
      core.addColorStop(1,   "rgba(220,40,80,0)");
      ctx.beginPath();
      ctx.arc(cx, cy, 24, 0, Math.PI * 2);
      ctx.fillStyle = core;
      ctx.fill();

      // Orbiting planets
      orbits.forEach((o) => {
        const angle = t * o.speed + o.phase;
        const cosT = Math.cos(o.tilt), sinT = Math.sin(o.tilt);
        const ex = o.rx * Math.cos(angle);
        const ey = o.ry * Math.sin(angle);
        const px = cx + ex * cosT - ey * sinT;
        const py = cy + ex * sinT + ey * cosT;
        const depth = 0.55 + 0.45 * Math.sin(angle);
        const pr = o.r * (0.7 + 0.3 * depth);

        const pg = ctx.createRadialGradient(px, py, 0, px, py, pr * 3.5);
        pg.addColorStop(0, o.color === "#9966ff" ? `rgba(160,100,255,${depth * 0.4})` : `rgba(255,80,120,${depth * 0.35})`);
        pg.addColorStop(1, "rgba(0,0,0,0)");
        ctx.beginPath();
        ctx.arc(px, py, pr * 3.5, 0, Math.PI * 2);
        ctx.fillStyle = pg;
        ctx.fill();

        const pb = ctx.createRadialGradient(px - pr * 0.3, py - pr * 0.3, 0, px, py, pr);
        if (o.color === "#9966ff") {
          pb.addColorStop(0,    "#e0ccff");
          pb.addColorStop(0.45, "#9966ff");
          pb.addColorStop(1,    "#220044");
        } else {
          pb.addColorStop(0,    "#ffbfcc");
          pb.addColorStop(0.45, o.color);
          pb.addColorStop(1,    "#5a0018");
        }
        ctx.beginPath();
        ctx.arc(px, py, pr, 0, Math.PI * 2);
        ctx.fillStyle = pb;
        ctx.fill();
      });

      raf = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(raf);
  }, []);

  const particles = Array.from({ length: 20 }, (_, i) => ({
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 10}s`,
    duration: `${8 + Math.random() * 14}s`,
    size: `${2 + Math.random() * 4}px`,
  }));

  return (
    <section className="hero grain relative" id="hero">
      {/* Sky background layer — stars, planes, clouds, moon */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
        {SKY_STARS.map((s, i) => (
          <div
            key={`star-${i}`}
            className="sky-star-wrap"
            style={{ top: s.top, animationDuration: s.flyDur, animationDelay: s.delay }}
          >
            <i
              className="fa-solid fa-star sky-star-icon"
              style={{ fontSize: s.size, animationDuration: s.twinkDur }}
            />
          </div>
        ))}

        {SKY_PLANES.map((p, i) => (
          <div
            key={`plane-${i}`}
            className="sky-plane-wrap"
            style={{ top: p.top, animationDuration: p.dur, animationDelay: p.delay }}
          >
            <i className="fa-solid fa-plane" style={{ fontSize: 13, color: 'rgba(180,210,255,0.4)' }} />
          </div>
        ))}

        {SKY_CLOUDS.map((c, i) => (
          <div
            key={`cloud-${i}`}
            className="sky-cloud-wrap"
            style={{ top: c.top, animationDuration: c.dur, animationDelay: c.delay }}
          >
            <i className="fa-solid fa-cloud" style={{ fontSize: c.size, color: 'rgba(255,255,255,0.06)' }} />
          </div>
        ))}

        <div className="sky-moon" style={{ top: '8%', right: '5%' }}>
          <i className="fa-solid fa-moon" style={{ fontSize: 26 }} />
        </div>
      </div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 1 }}>
        {particles.map((p, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: p.left,
              bottom: "-10px",
              width: p.size,
              height: p.size,
              animationDuration: p.duration,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>

      <div
        className="container mx-auto px-8 lg:px-16 max-w-[1600px] relative w-full"
        style={{ zIndex: 2 }}
      >
        <div className="grid items-center hero-grid">
          {/* Content */}
          <div style={{ color: "#fff", maxWidth: "100%" }}>
            <div className="hero-tag inline-flex items-center gap-2.5 px-5 py-2 rounded-full mb-7 text-sm font-semibold border"
              style={{ background: "rgba(255,255,255,0.06)", borderColor: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.8)" }}>
              <span className="w-2 h-2 rounded-full bg-green-400" style={{ animation: "pulseDot 2s infinite" }} />
              Trusted by <strong style={{ color: "white" }}>30+</strong>&nbsp;companies worldwide
            </div>

            <h1 className="font-heading font-bold mb-6 hero-h1"
              style={{ fontSize: "clamp(38px,7.8vw,120px)", lineHeight: 1.0 }}>
              We build technology<br />
              that drives<br />
              <span ref={wordRef} className="gradient-text">{typedWord}</span>
            </h1>

            <p className="hero-desc text-xl mb-8 max-w-2xl"
              style={{ color: "rgba(255,255,255,0.5)", lineHeight: 1.8 }}>
              We build, ship, and scale your product — so you can focus on growing your business.
            </p>

            <div className="hero-buttons flex items-center gap-4">
              <a href="#contact" className="btn btn-primary">
                Start your project <i className="fa-solid fa-arrow-right text-xs" />
              </a>
            </div>

            <div className="hero-48h flex items-center gap-3 mt-8 p-4 rounded-2xl border"
              style={{ background: "rgba(176,32,69,0.1)", borderColor: "rgba(176,32,69,0.15)" }}>
              <div className="flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center text-white text-sm"
                style={{ background: "linear-gradient(135deg,var(--accent),var(--coral))", animation: "glowPulse 2.5s infinite" }}>
                <i className="fa-solid fa-bolt" />
              </div>
              <p className="text-sm font-medium" style={{ color: "rgba(255,255,255,0.7)" }}>
                Your project starts in <strong style={{ color: "var(--accent-light)" }}>less than 48 hours</strong>.
              </p>
            </div>

            <div className="hero-terminal flex items-center gap-0 mt-6 rounded-lg border overflow-hidden"
              style={{ background: "rgba(0,12,24,0.7)", borderColor: "rgba(255,255,255,0.08)", padding: "10px 18px", fontFamily: "var(--mono)", fontSize: 13 }}>
              <span style={{ color: "#22c55e", marginRight: 8 }}>$</span>
              <span style={{ color: "rgba(255,255,255,0.7)" }}>skai --build your-project --deploy --fast</span>
              {showResult && (
                <span className="ml-3" style={{ color: "#22c55e" }}>
                  <i className="fa-solid fa-check" /> deployed
                </span>
              )}
            </div>
          </div>

          {/* Visual */}
          <div className="hero-visual relative">
            <div className="globe-wrap" style={{ position: "relative", display: "flex", alignItems: "flex-start", justifyContent: "center" }}>
              <canvas
                ref={orbitalRef}
                style={{ position: "relative", zIndex: 1, display: "block", width: "100%", height: "100%", objectFit: "cover" }}
              />

              {/* Float card 1 — <48h */}
              <div className="h-float" style={{ right: 0, top: "5%", animation: "float 5s ease-in-out 0.5s infinite" }}>
                <div className="font-heading text-2xl font-black" style={{ letterSpacing: -1, lineHeight: 1 }}>&lt;48h</div>
                <div className="text-xs mt-0.5" style={{ opacity: 0.5 }}>Project Kickoff</div>
              </div>

              {/* Float card 2 — 98% */}
              <div className="h-float" style={{ right: 0, bottom: "12%", animation: "floatSlow 6s ease-in-out infinite" }}>
                <div className="font-heading text-2xl font-black" style={{ letterSpacing: -1, lineHeight: 1 }}>98%</div>
                <div className="text-xs mt-0.5" style={{ opacity: 0.5 }}>Client satisfaction</div>
              </div>

              {/* Mini terminal */}
              <div className="h-float" style={{
                left: -20, top: "52%", transform: "translateY(-50%)",
                animation: "floatSlow 7s ease-in-out 1s infinite",
                padding: 0, overflow: "hidden", background: "rgba(0,18,32,0.9)"
              }}>
                <div className="flex gap-1.5 p-2.5 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
                  <div className="w-2 h-2 rounded-full bg-red-500" />
                  <div className="w-2 h-2 rounded-full bg-yellow-400" />
                  <div className="w-2 h-2 rounded-full bg-green-400" />
                </div>
                <div className="p-3" style={{ fontFamily: "var(--mono)", fontSize: 13, lineHeight: 2, color: "rgba(255,255,255,0.65)", minWidth: 255 }}>
                  <span style={{ color: "#22c55e" }}>$</span> skai deploy <span style={{ color: "#60a5fa" }}>--prod</span><br />
                  <span style={{ color: "#22d3ee" }}>✓ Live on production</span><br />
                  <span style={{ color: "#22c55e" }}>$</span>{" "}
                  <span style={{ animation: "blink 1s step-end infinite", background: "var(--accent)", display: "inline-block", height: 14, width: 7, verticalAlign: "middle" }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
