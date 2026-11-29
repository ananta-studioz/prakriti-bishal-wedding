interface WeddingConfig { bride: string; groom: string; date: string | null; }
const cfg: WeddingConfig = { bride: "प्रकृति", groom: "बिशाल", date: null };
interface Day { date: string; items: string[]; }
const days: Day[] = [
  { date: "२८ जनवरी", items: ["कसार वाटने", "हल्दी (Haldi)", "मेहेन्दी (Mehendi)"] },
  { date: "२९ जनवरी", items: ["शुभ विवाह (Marriage)", "प्रीतिभोज (Reception)"] }
];
const mantra: string[] = ["मङ्गलं भगवान् विष्णुः", "मङ्गलं गरुडध्वजः ।", "मङ्गलं पुण्डरीकाक्षः", "मङ्गलायतनो हरिः ॥"];
type Kind = "petal" | "marigold" | "spark";
interface Particle { x: number; y: number; vx: number; vy: number; r: number; rot: number; vr: number; kind: Kind; ph: number; c: string; }
const reduce: boolean = matchMedia("(prefers-reduced-motion: reduce)").matches;
const rnd = (a: number, b: number): number => a + Math.random() * (b - a);
const pick = <T,>(a: T[]): T => a[Math.floor(Math.random() * a.length)];
const byId = <T extends HTMLElement>(id: string): T => document.getElementById(id) as T;

class Sparkles {
  private ctx: CanvasRenderingContext2D;
  private items: Particle[] = [];
  private w = 0; private h = 0; private dpr = Math.min(devicePixelRatio || 1, 2);
  constructor(private canvas: HTMLCanvasElement) {
    this.ctx = canvas.getContext("2d")!;
    this.resize(); addEventListener("resize", () => this.resize());
    const n = innerWidth < 640 ? 12 : 22;
    for (let i = 0; i < n; i++) this.items.push(this.make(true));
    if (!reduce) requestAnimationFrame(() => this.tick()); else this.draw();
  }
  private resize(): void {
    this.w = innerWidth; this.h = innerHeight;
    this.canvas.width = this.w * this.dpr; this.canvas.height = this.h * this.dpr;
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }
  private make(initial: boolean): Particle {
    const kind: Kind = pick<Kind>(["petal", "petal", "marigold", "spark"]);
    const colors: Record<Kind, string[]> = { petal: ["#f7c6c9", "#f1a6b4", "#fff0e6"], marigold: ["#f6a21e", "#ffb73a"], spark: ["#ffe7a3", "#fff6d8"] };
    const up = kind === "spark";
    return { x: rnd(0, this.w), y: initial ? rnd(0, this.h) : (up ? this.h + 10 : -20), vx: rnd(-.15, .25), vy: up ? rnd(-.3, -.1) : rnd(.3, .8), r: up ? rnd(1, 2.2) : rnd(4, 7), rot: rnd(0, 6.28), vr: rnd(-.025, .025), kind, ph: rnd(0, 6.28), c: pick(colors[kind]) };
  }
  private draw(): void {
    const c = this.ctx; c.clearRect(0, 0, this.w, this.h);
    for (const p of this.items) {
      c.save(); c.translate(p.x, p.y); c.rotate(p.rot); c.fillStyle = p.c;
      if (p.kind === "spark") { c.globalAlpha = .3 + .6 * Math.abs(Math.sin(p.ph)); c.shadowColor = p.c; c.shadowBlur = 8; c.beginPath(); c.arc(0, 0, p.r, 0, 6.28); c.fill(); }
      else if (p.kind === "petal") { c.globalAlpha = .8; c.beginPath(); c.ellipse(0, 0, p.r * .6, p.r, 0, 0, 6.28); c.fill(); }
      else { c.globalAlpha = .85; for (let i = 0; i < 6; i++) { c.rotate(1.047); c.beginPath(); c.ellipse(0, p.r * .55, p.r * .32, p.r * .55, 0, 0, 6.28); c.fill(); } }
      c.restore();
    }
  }
  private tick(): void {
    for (let i = 0; i < this.items.length; i++) {
      const p = this.items[i]; p.ph += .03; p.rot += p.vr; p.x += p.vx + Math.sin(p.ph) * .4; p.y += p.vy;
      if (p.y > this.h + 30 || p.y < -30 || p.x < -30 || p.x > this.w + 30) this.items[i] = this.make(false);
    }
    this.draw(); requestAnimationFrame(() => this.tick());
  }
}

class Reveal {
  constructor(sel: string) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .15 });
    document.querySelectorAll(sel).forEach(el => io.observe(el));
  }
}

class Gate {
  constructor() {
    const gate = byId<HTMLElement>("gate"), btn = byId<HTMLButtonElement>("swag"), gimg = byId<HTMLImageElement>("gimg");
    const hero = document.querySelector<HTMLImageElement>(".gimg img");
    if (hero) gimg.src = hero.src;
    const lans = byId<HTMLElement>("lans");
    for (let i = 0; i < 8; i++) {
      const el = document.createElement("i"); el.className = "lan";
      el.style.cssText = `left:${rnd(2, 96)}%;--s:${rnd(14, 28)}px;--t:${rnd(18, 30)}s;--dl:${-rnd(0, 28)}s`;
      lans.appendChild(el);
    }
    btn.addEventListener("click", () => {
      gate.classList.add("open"); document.body.classList.remove("locked"); scrollTo(0, 0);
      window.setTimeout(() => gate.remove(), 1900);
    }, { once: true });
    btn.focus({ preventScroll: true });
  }
}

function countdown(target: string | null): void {
  const box = byId<HTMLElement>("count");
  if (!target) { box.textContent = "शुभ मिति चाँडै घोषणा हुनेछ"; return; }
  const end = new Date(target).getTime();
  const render = (): void => {
    const d = Math.max(0, end - Date.now());
    const u: [number, string][] = [[d / 864e5, "days"], [d / 36e5 % 24, "hrs"], [d / 6e4 % 60, "min"], [d / 1e3 % 60, "sec"]];
    box.innerHTML = u.map(([v, l]) => `<span><b>${Math.floor(v)}</b>${l}</span>`).join("");
  };
  render(); setInterval(render, 1000);
}

function rsvp(): void {
  const f = byId<HTMLFormElement>("f"), ty = byId<HTMLElement>("ty");
  f.addEventListener("submit", (e: Event) => {
    e.preventDefault();
    const name = (f.elements.namedItem("name") as HTMLInputElement).value.trim();
    f.style.display = "none"; ty.style.display = "block";
    ty.textContent = `धन्यवाद ${name}! We can’t wait to celebrate with you.`;
  });
}

document.querySelectorAll<HTMLElement>("[data-groom]").forEach(e => e.textContent = cfg.groom);
document.querySelectorAll<HTMLElement>("[data-bride]").forEach(e => e.textContent = cfg.bride);
byId<HTMLElement>("sched").innerHTML = days.map((d: Day) =>
  `<div class="day rv"><div class="date dv">${d.date}</div><ul>${d.items.map((i: string) => `<li class="dv">${i}</li>`).join("")}</ul></div>`).join("");
byId<HTMLElement>("mantra").innerHTML = mantra.map((l: string, i: number) => `<span style="--d:${(i * 0.9).toFixed(1)}s">${l}</span>`).join("");
new Sparkles(byId<HTMLCanvasElement>("fx"));
new Gate();
countdown(cfg.date);
rsvp();
new Reveal(".rv");
