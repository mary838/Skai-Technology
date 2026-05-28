"use client";
import { useEffect, useRef, useState, useCallback } from "react";

/* ── Types ── */
interface Vec2 { x: number; y: number; }
interface Bullet extends Vec2 { active: boolean; }
interface Enemy extends Vec2 {
  active: boolean;
  type: number;
  hp: number;
  shootCooldown: number;
}
interface Particle extends Vec2 {
  vx: number; vy: number; life: number; maxLife: number; color: string; size: number;
}
interface EnemyBullet extends Vec2 { active: boolean; }
interface Upgrades {
  rapidFire: boolean;
  doubleShot: boolean;
  extraLife: boolean;
  shield: boolean;
  powerShot: boolean;
}

const DEFAULT_UPGRADES: Upgrades = { rapidFire: false, doubleShot: false, extraLife: false, shield: false, powerShot: false };

const SHOP_ITEMS: { key: keyof Upgrades; name: string; desc: string; cost: number; icon: string }[] = [
  { key: "rapidFire",  name: "Rapid Fire",     desc: "Shoot twice as fast",              cost: 25,  icon: "⚡" },
  { key: "doubleShot", name: "Double Barrel",  desc: "Fire 2 bullets side by side",      cost: 50,  icon: "💥" },
  { key: "extraLife",  name: "Extra Life",     desc: "+1 life per mission",              cost: 35,  icon: "❤️" },
  { key: "shield",     name: "Shield Burst",   desc: "3 s invincibility at mission start", cost: 20, icon: "🛡️" },
  { key: "powerShot",  name: "Power Shot",     desc: "Bullets deal 2 damage",            cost: 60,  icon: "🔥" },
];

const W = 800;
const H = 600;
const PLAYER_W = 50;
const PLAYER_H = 36;
const BULLET_SPEED = 10;
const ENEMY_BULLET_SPEED = 4;
const PLAYER_SPEED = 5;
const COLS = 10;
const ROWS = 4;
const ENEMY_W = 48;
const ENEMY_H = 36;

function spawnEnemies(wave: number): Enemy[] {
  const enemies: Enemy[] = [];
  const startX = (W - COLS * (ENEMY_W + 12)) / 2 + ENEMY_W / 2;
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      enemies.push({
        x: startX + c * (ENEMY_W + 12),
        y: 60 + r * (ENEMY_H + 14) - (wave - 1) * 10,
        active: true,
        type: r < 1 ? 2 : r < 3 ? 1 : 0,
        hp: r < 1 ? 2 : 1,
        shootCooldown: Math.floor(Math.random() * 180),
      });
    }
  }
  return enemies;
}

export default function GamePage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef({
    playerX: W / 2,
    bullets: [] as Bullet[],
    enemyBullets: [] as EnemyBullet[],
    enemies: spawnEnemies(1),
    particles: [] as Particle[],
    score: 0,
    coins: 0,
    totalCoins: 0,
    upgrades: { ...DEFAULT_UPGRADES } as Upgrades,
    lives: 3,
    wave: 1,
    enemyDir: 1,
    enemySpeed: 0.4,
    enemyMoveTimer: 0,
    enemyMoveInterval: 40,
    shootCooldown: 0,
    gameState: "start" as "start" | "playing" | "dead" | "win",
    highScore: 0,
    invincible: 0,
    starfield: [] as { x: number; y: number; r: number; speed: number }[],
  });
  const keysRef = useRef<Record<string, boolean>>({});
  const rafRef = useRef<number>(0);
  const logoRef = useRef<HTMLImageElement | null>(null);
  const [uiState, setUiState] = useState<"start" | "playing" | "dead" | "win">("start");
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [wave, setWave] = useState(1);
  const [highScore, setHighScore] = useState(0);
  const [totalCoins, setTotalCoins] = useState(0);
  const [upgrades, setUpgrades] = useState<Upgrades>({ ...DEFAULT_UPGRADES });
  const [showShop, setShowShop] = useState(false);

  /* ── Lock body background for game page ── */
  useEffect(() => {
    const prev = document.body.style.cssText;
    document.body.style.background = "#040d15";
    document.body.style.overflow = "hidden";
    return () => { document.body.style.cssText = prev; };
  }, []);

  /* ── Logo preload ── */
  useEffect(() => {
    const img = new Image();
    img.src = "/assets/team/skai_technology_cambodia_logo.jpeg";
    img.onload = () => { logoRef.current = img; };
  }, []);

  /* ── Starfield + saved data init ── */
  useEffect(() => {
    const s = stateRef.current;
    s.starfield = Array.from({ length: 180 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.5 + 0.3,
      speed: Math.random() * 0.5 + 0.15,
    }));
    const saved = localStorage.getItem("skaiGameHigh");
    if (saved) { s.highScore = parseInt(saved, 10); setHighScore(s.highScore); }

    const savedCoins = localStorage.getItem("skaiGameCoins");
    if (savedCoins) { s.totalCoins = parseInt(savedCoins, 10); setTotalCoins(s.totalCoins); }

    const savedUpgrades = localStorage.getItem("skaiGameUpgrades");
    if (savedUpgrades) {
      try {
        const u = JSON.parse(savedUpgrades);
        s.upgrades = { ...DEFAULT_UPGRADES, ...u };
        setUpgrades({ ...s.upgrades });
      } catch { /* ignore corrupt data */ }
    }
  }, []);

  /* ── Input ── */
  useEffect(() => {
    const down = (e: KeyboardEvent) => { keysRef.current[e.code] = true; e.preventDefault(); };
    const up = (e: KeyboardEvent) => { keysRef.current[e.code] = false; };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => { window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); };
  }, []);

  const spawnParticles = useCallback((x: number, y: number, color: string, count = 12) => {
    const s = stateRef.current;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 3 + 1;
      s.particles.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: 1, maxLife: 1, color, size: Math.random() * 4 + 2 });
    }
  }, []);

  const buyUpgrade = useCallback((key: keyof Upgrades, cost: number) => {
    const s = stateRef.current;
    if (s.upgrades[key] || s.totalCoins < cost) return;
    s.totalCoins -= cost;
    s.upgrades = { ...s.upgrades, [key]: true };
    localStorage.setItem("skaiGameCoins", String(s.totalCoins));
    localStorage.setItem("skaiGameUpgrades", JSON.stringify(s.upgrades));
    setTotalCoins(s.totalCoins);
    setUpgrades({ ...s.upgrades });
  }, []);

  const resetGame = useCallback((wave = 1) => {
    const s = stateRef.current;
    s.playerX = W / 2;
    s.bullets = [];
    s.enemyBullets = [];
    s.enemies = spawnEnemies(wave);
    s.particles = [];
    s.score = 0;
    s.coins = 0;
    s.lives = 3 + (s.upgrades.extraLife ? 1 : 0);
    s.wave = wave;
    s.enemyDir = 1;
    s.enemySpeed = 0.4 + (wave - 1) * 0.15;
    s.enemyMoveTimer = 0;
    s.enemyMoveInterval = Math.max(15, 40 - (wave - 1) * 5);
    s.shootCooldown = 0;
    s.gameState = "playing";
    s.invincible = s.upgrades.shield ? 180 : 0;
    setScore(0);
    setLives(s.lives);
    setWave(wave);
    setUiState("playing");
    setShowShop(false);
  }, []);

  /* ── Game loop ── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    const drawPlayer = (x: number, inv: number) => {
      if (inv > 0 && Math.floor(inv / 4) % 2 === 0) return;
      ctx.save();
      const logo = logoRef.current;
      if (logo && logo.complete) {
        const imgW = 64; const imgH = 64;
        ctx.drawImage(logo, x - imgW / 2, H - 48 - imgH / 2, imgW, imgH);
      } else {
        ctx.translate(x, H - 48);
        ctx.beginPath();
        ctx.moveTo(0, -PLAYER_H / 2);
        ctx.lineTo(PLAYER_W / 2, PLAYER_H / 2);
        ctx.lineTo(-PLAYER_W / 2, PLAYER_H / 2);
        ctx.closePath();
        ctx.fillStyle = "#b02045"; ctx.fill();
        ctx.beginPath(); ctx.arc(0, 0, 9, 0, Math.PI * 2);
        ctx.fillStyle = "#fafbfc"; ctx.fill();
      }
      ctx.restore();
    };

    const drawEnemy = (e: Enemy) => {
      if (!e.active) return;
      ctx.save();
      ctx.translate(e.x, e.y);
      if (e.type === 2) {
        ctx.beginPath();
        ctx.moveTo(0, -18); ctx.lineTo(18, 0); ctx.lineTo(0, 18); ctx.lineTo(-18, 0);
        ctx.closePath();
        ctx.fillStyle = "#c42b50"; ctx.strokeStyle = "#e8456a"; ctx.lineWidth = 2;
        ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(0, 0, 5, 0, Math.PI * 2);
        ctx.fillStyle = "#fff"; ctx.fill();
      } else if (e.type === 1) {
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2 - Math.PI / 6;
          i === 0 ? ctx.moveTo(Math.cos(a) * 16, Math.sin(a) * 16) : ctx.lineTo(Math.cos(a) * 16, Math.sin(a) * 16);
        }
        ctx.closePath();
        ctx.fillStyle = "#24506e"; ctx.strokeStyle = "#64748b"; ctx.lineWidth = 1.5;
        ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(0, 0, 4, 0, Math.PI * 2);
        ctx.fillStyle = "#e8456a"; ctx.fill();
      } else {
        ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 2);
        ctx.fillStyle = "#1a3d5c"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.5;
        ctx.fill(); ctx.stroke();
        ctx.strokeStyle = "#64748b"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(-6, -14); ctx.lineTo(-10, -22); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(6, -14); ctx.lineTo(10, -22); ctx.stroke();
        ctx.fillStyle = "#e8456a";
        ctx.beginPath(); ctx.arc(-5, -2, 3, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(5, -2, 3, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    };

    const loop = () => {
      const s = stateRef.current;
      const keys = keysRef.current;

      /* Scroll stars */
      s.starfield.forEach(star => { star.y += star.speed; if (star.y > H) star.y = 0; });

      /* Draw background */
      ctx.fillStyle = "#040d15";
      ctx.fillRect(0, 0, W, H);
      s.starfield.forEach(star => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${0.5 + star.r * 0.3})`;
        ctx.fill();
      });

      if (s.gameState === "start" || s.gameState === "dead" || s.gameState === "win") {
        rafRef.current = requestAnimationFrame(loop);
        return;
      }

      /* Player movement */
      if (keys["ArrowLeft"] || keys["KeyA"]) s.playerX = Math.max(PLAYER_W / 2, s.playerX - PLAYER_SPEED);
      if (keys["ArrowRight"] || keys["KeyD"]) s.playerX = Math.min(W - PLAYER_W / 2, s.playerX + PLAYER_SPEED);

      /* Shoot — apply rapidFire / doubleShot */
      const fireCooldown = s.upgrades.rapidFire ? 8 : 14;
      if (s.shootCooldown > 0) s.shootCooldown--;
      if ((keys["Space"] || keys["ArrowUp"]) && s.shootCooldown === 0) {
        s.bullets.push({ x: s.playerX, y: H - 48 - PLAYER_H / 2, active: true });
        if (s.upgrades.doubleShot) {
          s.bullets.push({ x: s.playerX - 14, y: H - 48 - PLAYER_H / 2, active: true });
          s.bullets.push({ x: s.playerX + 14, y: H - 48 - PLAYER_H / 2, active: true });
        }
        s.shootCooldown = fireCooldown;
      }

      /* Update bullets */
      s.bullets.forEach(b => { if (b.active) b.y -= BULLET_SPEED; });
      s.bullets = s.bullets.filter(b => b.active && b.y > -10);

      /* Enemy movement */
      s.enemyMoveTimer++;
      const activeEnemies = s.enemies.filter(e => e.active);
      if (s.enemyMoveTimer >= s.enemyMoveInterval) {
        s.enemyMoveTimer = 0;
        const step = s.enemySpeed + activeEnemies.length < 10 ? 2.5 : s.enemySpeed;
        s.enemies.forEach(e => { if (e.active) e.x += s.enemyDir * (step * 10); });
        const minX = Math.min(...activeEnemies.map(e => e.x));
        const maxX = Math.max(...activeEnemies.map(e => e.x));
        if (maxX > W - ENEMY_W / 2 - 10 || minX < ENEMY_W / 2 + 10) {
          s.enemyDir *= -1;
          s.enemies.forEach(e => { if (e.active) e.y += 20; });
        }
      }

      /* Enemy shoot */
      const bottom: Record<number, Enemy> = {};
      s.enemies.forEach(e => {
        if (!e.active) return;
        const col = Math.round(e.x / (ENEMY_W + 12));
        if (!bottom[col] || e.y > bottom[col].y) bottom[col] = e;
      });
      s.enemies.forEach(e => {
        if (!e.active) return;
        e.shootCooldown--;
        const col = Math.round(e.x / (ENEMY_W + 12));
        if (e.shootCooldown <= 0 && bottom[col] === e) {
          e.shootCooldown = Math.floor(Math.random() * 120) + 80 - s.wave * 10;
          s.enemyBullets.push({ x: e.x, y: e.y + ENEMY_H / 2, active: true });
        }
      });
      s.enemyBullets.forEach(b => { if (b.active) b.y += ENEMY_BULLET_SPEED; });
      s.enemyBullets = s.enemyBullets.filter(b => b.active && b.y < H + 10);

      /* Bullet vs enemy — apply powerShot, earn coins on kill */
      s.bullets.forEach(b => {
        if (!b.active) return;
        s.enemies.forEach(e => {
          if (!e.active) return;
          if (Math.abs(b.x - e.x) < 20 && Math.abs(b.y - e.y) < 18) {
            b.active = false;
            e.hp -= s.upgrades.powerShot ? 2 : 1;
            spawnParticles(e.x, e.y, e.type === 2 ? "#c42b50" : "#64748b", 8);
            if (e.hp <= 0) {
              e.active = false;
              s.score += e.type === 2 ? 30 : e.type === 1 ? 20 : 10;
              s.coins += e.type === 2 ? 3 : e.type === 1 ? 2 : 1;
              spawnParticles(e.x, e.y, "#e8456a", 18);
              setScore(s.score);
            }
          }
        });
      });

      /* Enemy bullet vs player */
      if (s.invincible > 0) s.invincible--;
      s.enemyBullets.forEach(b => {
        if (!b.active || s.invincible > 0) return;
        if (Math.abs(b.x - s.playerX) < 22 && Math.abs(b.y - (H - 48)) < 20) {
          b.active = false;
          s.lives--;
          s.invincible = 120;
          spawnParticles(s.playerX, H - 48, "#b02045", 20);
          setLives(s.lives);
          if (s.lives <= 0) {
            if (s.score > s.highScore) {
              s.highScore = s.score;
              localStorage.setItem("skaiGameHigh", String(s.score));
              setHighScore(s.score);
            }
            /* Save coins before switching to dead */
            s.totalCoins += s.coins;
            s.coins = 0;
            localStorage.setItem("skaiGameCoins", String(s.totalCoins));
            setTotalCoins(s.totalCoins);
            s.gameState = "dead";
            setUiState("dead");
          }
        }
      });

      /* Enemy reaches bottom */
      if (activeEnemies.some(e => e.y > H - 80)) {
        s.totalCoins += s.coins;
        s.coins = 0;
        localStorage.setItem("skaiGameCoins", String(s.totalCoins));
        setTotalCoins(s.totalCoins);
        s.gameState = "dead";
        setUiState("dead");
      }

      /* All enemies cleared → next wave */
      if (activeEnemies.length === 0) {
        const nextWave = s.wave + 1;
        if (s.score > s.highScore) {
          s.highScore = s.score;
          localStorage.setItem("skaiGameHigh", String(s.score));
          setHighScore(s.score);
        }
        /* Save coins on wave clear */
        s.totalCoins += s.coins;
        s.coins = 0;
        localStorage.setItem("skaiGameCoins", String(s.totalCoins));
        setTotalCoins(s.totalCoins);

        s.wave = nextWave;
        s.enemies = spawnEnemies(nextWave);
        s.enemyDir = 1;
        s.enemySpeed = 0.4 + (nextWave - 1) * 0.15;
        s.enemyMoveInterval = Math.max(15, 40 - (nextWave - 1) * 5);
        spawnParticles(W / 2, H / 2, "#4ade80", 40);
        setWave(nextWave);
      }

      /* Draw particles */
      s.particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        p.vx *= 0.95; p.vy *= 0.95;
        p.life -= 0.025;
        if (p.life <= 0) return;
        ctx.globalAlpha = p.life;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      s.particles = s.particles.filter(p => p.life > 0);

      /* Draw enemies */
      s.enemies.forEach(drawEnemy);

      /* Draw enemy bullets */
      s.enemyBullets.forEach(b => {
        if (!b.active) return;
        const g = ctx.createLinearGradient(b.x, b.y - 10, b.x, b.y + 10);
        g.addColorStop(0, "rgba(232,69,106,0)");
        g.addColorStop(0.5, "#e8456a");
        g.addColorStop(1, "rgba(232,69,106,0)");
        ctx.beginPath(); ctx.rect(b.x - 2, b.y - 10, 4, 20);
        ctx.fillStyle = g; ctx.fill();
      });

      /* Draw player bullets */
      s.bullets.forEach(b => {
        if (!b.active) return;
        const g = ctx.createLinearGradient(b.x, b.y + 12, b.x, b.y - 12);
        g.addColorStop(0, "rgba(176,32,69,0)");
        g.addColorStop(0.4, "#b02045");
        g.addColorStop(1, s.upgrades.powerShot ? "#fbbf24" : "#fff");
        ctx.beginPath(); ctx.rect(b.x - 2, b.y - 12, 4, 24);
        ctx.fillStyle = g; ctx.fill();
      });

      /* Draw player */
      drawPlayer(s.playerX, s.invincible);

      /* Shield indicator */
      if (s.invincible > 0 && s.upgrades.shield) {
        ctx.save();
        ctx.globalAlpha = (s.invincible / 180) * 0.4;
        ctx.beginPath();
        ctx.arc(s.playerX, H - 48, 36, 0, Math.PI * 2);
        ctx.fillStyle = "#60a5fa";
        ctx.fill();
        ctx.restore();
      }

      /* HUD */
      const hud = (text: string, x: number, y: number, size = 14, color = "#fafbfc") => {
        ctx.font = `600 ${size}px "Space Grotesk", sans-serif`;
        ctx.fillStyle = color;
        ctx.fillText(text, x, y);
      };
      hud(`SCORE: ${s.score}`, 16, 26, 15);
      hud(`COINS: ${s.totalCoins + s.coins}`, 16, 46, 13, "#fbbf24");
      hud(`WAVE ${s.wave}`, W / 2 - 30, 26, 15);
      hud(`HI: ${s.highScore}`, W - 110, 26, 15, "#64748b");
      for (let i = 0; i < s.lives; i++) {
        const logo = logoRef.current;
        if (logo && logo.complete) {
          ctx.drawImage(logo, W - 36 - i * 28, H - 28, 20, 20);
        } else {
          ctx.save();
          ctx.translate(W - 24 - i * 28, H - 16);
          ctx.beginPath();
          ctx.moveTo(0, -8); ctx.lineTo(10, 8); ctx.lineTo(-10, 8);
          ctx.closePath();
          ctx.fillStyle = "#b02045"; ctx.fill();
          ctx.restore();
        }
      }

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, [spawnParticles, logoRef]);

  const startGame = () => resetGame(1);

  return (
    <div style={{ position: "fixed", inset: 0, background: "#040d15", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font)" }}>
      <div style={{ position: "relative", width: "100vw", height: "100vh" }}>
        <canvas ref={canvasRef} width={W} height={H} style={{ display: "block", width: "100%", height: "100%" }} />

        {/* Back link */}
        <a href="/" style={{ position: "absolute", top: 14, left: 16, color: "#475569", fontSize: 20, fontWeight: 600, textDecoration: "none", zIndex: 10 }}>
          ← Back
        </a>

        {/* Start overlay */}
        {uiState === "start" && !showShop && (
          <Overlay>
            <CoinBadge coins={totalCoins} />
            <div style={{ color: "#b02045", fontSize: 11, fontWeight: 700, letterSpacing: 4, textTransform: "uppercase", marginBottom: 12 }}>SKAI Technology</div>
            <h1 style={{ fontFamily: "var(--heading)", fontSize: "clamp(36px,6vw,64px)", fontWeight: 900, color: "#fff", letterSpacing: -2, lineHeight: 1, marginBottom: 8 }}>SKAI Defender</h1>
            <p style={{ color: "#64748b", fontSize: 14, marginBottom: 32 }}>Destroy the bugs. Protect the codebase.</p>
            <Controls />
            <div style={{ display: "flex", gap: 12 }}>
              <button onClick={startGame} style={btnStyle}>Launch Mission</button>
              <button onClick={() => setShowShop(true)} style={{ ...btnStyle, background: "transparent", border: "2px solid #fbbf24", color: "#fbbf24" }}>
                ◆ Shop
              </button>
            </div>
          </Overlay>
        )}

        {/* Game over overlay */}
        {uiState === "dead" && !showShop && (
          <Overlay>
            <div style={{ color: "#ef4444", fontSize: 11, fontWeight: 700, letterSpacing: 4, textTransform: "uppercase", marginBottom: 12 }}>Mission Failed</div>
            <h1 style={{ fontFamily: "var(--heading)", fontSize: "clamp(32px,5vw,56px)", fontWeight: 900, color: "#fff", letterSpacing: -2, lineHeight: 1, marginBottom: 16 }}>GAME OVER</h1>
            <CoinBadge coins={totalCoins} label="Total Coins" />
            <div style={{ display: "flex", gap: 40, marginBottom: 32 }}>
              <Stat label="Score" value={score} />
              <Stat label="Best" value={highScore} />
              <Stat label="Wave" value={wave} />
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              <button onClick={startGame} style={btnStyle}>Play Again</button>
              <button onClick={() => setShowShop(true)} style={{ ...btnStyle, background: "transparent", border: "2px solid #fbbf24", color: "#fbbf24" }}>
                ◆ Shop
              </button>
            </div>
          </Overlay>
        )}

        {/* Shop overlay */}
        {showShop && (
          <Shop
            totalCoins={totalCoins}
            upgrades={upgrades}
            onBuy={buyUpgrade}
            onClose={() => setShowShop(false)}
          />
        )}
      </div>
    </div>
  );
}

/* ── Sub-components ── */

function Overlay({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      position: "absolute", inset: 0, display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      background: "rgba(4,13,21,0.65)", backdropFilter: "blur(4px)",
    }}>
      {children}
    </div>
  );
}

function CoinBadge({ coins, label = "Coins" }: { coins: number; label?: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6, background: "rgba(251,191,36,0.12)", border: "1px solid rgba(251,191,36,0.3)", borderRadius: 100, padding: "6px 16px", marginBottom: 16 }}>
      <span style={{ fontSize: 14 }}>◆</span>
      <span style={{ color: "#fbbf24", fontWeight: 700, fontSize: 15 }}>{coins}</span>
      <span style={{ color: "#92630a", fontSize: 12 }}>{label}</span>
    </div>
  );
}

function Controls() {
  return (
    <div style={{ display: "flex", gap: 20, marginBottom: 28 }}>
      {[["← →", "Move"], ["Space", "Shoot"]].map(([key, act]) => (
        <div key={key} style={{ textAlign: "center" }}>
          <div style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "6px 14px", color: "#fafbfc", fontSize: 13, fontWeight: 600, marginBottom: 4 }}>{key}</div>
          <div style={{ color: "#64748b", fontSize: 11 }}>{act}</div>
        </div>
      ))}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ fontFamily: "var(--heading)", fontSize: 32, fontWeight: 900, color: "#fff", letterSpacing: -1 }}>{value}</div>
      <div style={{ color: "#64748b", fontSize: 12, fontWeight: 600 }}>{label}</div>
    </div>
  );
}

function Shop({ totalCoins, upgrades, onBuy, onClose }: {
  totalCoins: number;
  upgrades: Upgrades;
  onBuy: (key: keyof Upgrades, cost: number) => void;
  onClose: () => void;
}) {
  return (
    <Overlay>
      <div style={{
        background: "rgba(8,18,32,0.97)", border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: 20, padding: "28px 28px 24px", maxWidth: 560, width: "90%",
        display: "flex", flexDirection: "column", gap: 20,
      }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ color: "#fbbf24", fontSize: 10, fontWeight: 700, letterSpacing: 4, textTransform: "uppercase", marginBottom: 4 }}>Upgrade Center</div>
            <div style={{ color: "#fff", fontSize: 22, fontWeight: 900, fontFamily: "var(--heading)", letterSpacing: -1 }}>SHOP</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ color: "#64748b", fontSize: 11, marginBottom: 2 }}>Balance</div>
            <div style={{ color: "#fbbf24", fontSize: 26, fontWeight: 900, lineHeight: 1 }}>◆ {totalCoins}</div>
          </div>
        </div>

        {/* Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {SHOP_ITEMS.map(item => {
            const owned = upgrades[item.key];
            const canAfford = totalCoins >= item.cost;
            return (
              <div key={item.key} style={{
                background: owned ? "rgba(74,222,128,0.08)" : "rgba(255,255,255,0.03)",
                border: `1px solid ${owned ? "rgba(74,222,128,0.25)" : "rgba(255,255,255,0.08)"}`,
                borderRadius: 12, padding: 14,
                display: "flex", flexDirection: "column", gap: 6,
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <span style={{ fontSize: 22 }}>{item.icon}</span>
                  {owned
                    ? <span style={{ background: "rgba(74,222,128,0.2)", color: "#4ade80", fontSize: 9, fontWeight: 700, padding: "2px 8px", borderRadius: 100, letterSpacing: 1 }}>OWNED</span>
                    : <span style={{ color: "#fbbf24", fontSize: 13, fontWeight: 700 }}>◆ {item.cost}</span>
                  }
                </div>
                <div style={{ color: "#f1f5f9", fontSize: 13, fontWeight: 700 }}>{item.name}</div>
                <div style={{ color: "#64748b", fontSize: 11, lineHeight: 1.5 }}>{item.desc}</div>
                {!owned && (
                  <button
                    onClick={() => onBuy(item.key, item.cost)}
                    disabled={!canAfford}
                    style={{
                      marginTop: 4, width: "100%", padding: "7px 0", borderRadius: 8, border: "none",
                      background: canAfford ? "#fbbf24" : "rgba(255,255,255,0.06)",
                      color: canAfford ? "#040d15" : "#475569",
                      fontWeight: 700, fontSize: 12, cursor: canAfford ? "pointer" : "not-allowed",
                      fontFamily: "inherit",
                    }}
                  >
                    {canAfford ? "BUY" : "Not enough coins"}
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <div style={{ color: "#475569", fontSize: 11, textAlign: "center" }}>
          Upgrades are permanent — they stay across all missions.
        </div>

        <button onClick={onClose} style={{ ...btnStyle, background: "transparent", border: "1px solid rgba(255,255,255,0.12)", color: "#94a3b8", fontSize: 14 }}>
          ← Back
        </button>
      </div>
    </Overlay>
  );
}

const btnStyle: React.CSSProperties = {
  background: "#b02045",
  border: "none",
  borderRadius: 100,
  color: "#fff",
  cursor: "pointer",
  fontSize: 15,
  fontWeight: 700,
  padding: "14px 40px",
  transition: "all 0.3s",
  fontFamily: "inherit",
};
