import { useEffect, useRef } from "react";

interface Mote {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  color: string;
  phase: number;
}

interface Leaf {
  x: number;
  y: number;
  size: number;
  vy: number;
  rot: number;
  spin: number;
  sway: number;
  phase: number;
  color: string;
  alpha: number;
}

/** Fondo vivo: motas bioluminiscentes que ascienden + hojas que caen meciéndose. */
export default function SporeField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animId = 0;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const moteColors = ["#4fe0c0", "#9ff2dc", "#f2a93b", "#b9e05a"];
    const leafColors = ["#3f5f22", "#557a2c", "#6e9436", "#2f4a1c", "#8fb043"];

    const moteCount = Math.min(55, Math.floor((width * height) / 26000));
    const leafCount = width < 640 ? 6 : 13;

    const motes: Mote[] = Array.from({ length: moteCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.6 + 0.5,
      vx: (Math.random() - 0.5) * 0.15,
      vy: -(Math.random() * 0.25 + 0.05),
      alpha: Math.random() * 0.6 + 0.2,
      color: moteColors[Math.floor(Math.random() * moteColors.length)],
      phase: Math.random() * Math.PI * 2,
    }));

    const newLeaf = (initial: boolean): Leaf => ({
      x: Math.random() * width,
      y: initial ? Math.random() * height : -30,
      size: Math.random() * 7 + 5,
      vy: Math.random() * 0.35 + 0.2,
      rot: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.02,
      sway: Math.random() * 1.2 + 0.4,
      phase: Math.random() * Math.PI * 2,
      color: leafColors[Math.floor(Math.random() * leafColors.length)],
      alpha: Math.random() * 0.4 + 0.45,
    });
    const leaves: Leaf[] = Array.from({ length: leafCount }, () => newLeaf(true));

    const drawLeaf = (l: Leaf) => {
      const s = l.size;
      ctx.save();
      ctx.translate(l.x, l.y);
      ctx.rotate(l.rot);
      // Escala en X simulando el giro 3D de la hoja
      ctx.scale(Math.cos(l.phase * 0.7) * 0.6 + 0.4, 1);
      ctx.globalAlpha = l.alpha;
      ctx.fillStyle = l.color;
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.quadraticCurveTo(s * 0.75, -s * 0.2, 0, s);
      ctx.quadraticCurveTo(-s * 0.75, -s * 0.2, 0, -s);
      ctx.fill();
      ctx.strokeStyle = "rgba(185, 224, 90, 0.35)";
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.9);
      ctx.lineTo(0, s * 1.25);
      ctx.stroke();
      ctx.restore();
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height);

      for (const m of motes) {
        if (!reduced) {
          m.x += m.vx + Math.sin(t * 0.0006 + m.phase) * 0.12;
          m.y += m.vy;
          if (m.y < -10) {
            m.y = height + 10;
            m.x = Math.random() * width;
          }
        }
        const flicker = 0.65 + Math.sin(t * 0.002 + m.phase) * 0.35;
        ctx.globalAlpha = m.alpha * flicker;
        ctx.fillStyle = m.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = m.color;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;

      for (let i = 0; i < leaves.length; i++) {
        const l = leaves[i];
        if (!reduced) {
          l.phase += 0.012;
          l.y += l.vy;
          l.x += Math.sin(l.phase) * l.sway * 0.5;
          l.rot += l.spin + Math.cos(l.phase) * 0.004;
          if (l.y > height + 30) leaves[i] = newLeaf(false);
        }
        drawLeaf(l);
      }

      if (!reduced) animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[2] h-full w-full" />;
}
