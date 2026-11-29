import { useEffect, useRef, useState } from "react";

type ViewMode = "render" | "wireframe";

/**
 * Núcleo 3D interactivo temporal en Canvas 2D.
 * Cuando tu motor de Rust (wgpu + WASM) esté listo, solo reemplazas el cuerpo de este componente
 * por el montaje del <canvas> de Rust sin tocar el resto del Home.
 */
export default function CyberCoreHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<ViewMode>("render");
  const [pulseCount, setPulseCount] = useState(0);

  const dragRef = useRef({
    dragging: false,
    lastX: 0,
    lastY: 0,
    rotX: 0.35,
    rotY: 0.4,
    pulse: 0,
  });

  useEffect(() => {
    dragRef.current.pulse = 1;
  }, [pulseCount]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;

    // Vértices de un cubo biselado / octaedro técnico
    const cubeVerts = [
      [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
      [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1],
    ];
    const cubeEdges = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
    ];

    const project = (x: number, y: number, z: number, size: number, cx: number, cy: number) => {
      const { rotX, rotY } = dragRef.current;
      // Rotación Y
      const x1 = x * Math.cos(rotY) - z * Math.sin(rotY);
      const z1 = x * Math.sin(rotY) + z * Math.cos(rotY);
      // Rotación X
      const y2 = y * Math.cos(rotX) - z1 * Math.sin(rotX);
      const z2 = y * Math.sin(rotX) + z1 * Math.cos(rotX);

      const perspective = 3.2 / (3.2 - z2 * 0.65);
      return {
        x: cx + x1 * size * perspective,
        y: cy + y2 * size * perspective,
        scale: perspective,
        depth: z2,
      };
    };

    const render = (time: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const w = rect.width;
      const h = rect.height;
      const cx = w / 2;
      const cy = h / 2;
      const baseSize = Math.min(w, h) * 0.24;

      if (!dragRef.current.dragging) {
        dragRef.current.rotY += 0.0055;
        dragRef.current.rotX = 0.32 + Math.sin(time * 0.0012) * 0.12;
      }
      dragRef.current.pulse = Math.max(0, dragRef.current.pulse - 0.018);
      const pulse = dragRef.current.pulse;

      ctx.clearRect(0, 0, w, h);

      // Halo energético trasero
      const glow = ctx.createRadialGradient(cx, cy, 12, cx, cy, baseSize * 1.9);
      if (mode === "render") {
        glow.addColorStop(0, `rgba(255, 157, 46, ${0.42 + pulse * 0.35})`);
        glow.addColorStop(0.45, "rgba(0, 240, 255, 0.16)");
        glow.addColorStop(0.75, "rgba(74, 222, 128, 0.09)");
        glow.addColorStop(1, "rgba(0, 0, 0, 0)");
      } else {
        glow.addColorStop(0, "rgba(0, 240, 255, 0.28)");
        glow.addColorStop(1, "rgba(0, 0, 0, 0)");
      }
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, baseSize * 1.9, 0, Math.PI * 2);
      ctx.fill();

      // Onda de pulso activa
      if (pulse > 0.01) {
        ctx.strokeStyle = `rgba(0, 240, 255, ${pulse})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, baseSize * (1 + (1 - pulse) * 1.25), 0, Math.PI * 2);
        ctx.stroke();
      }

      // Anillos orbitales de tecnología + enredaderas
      for (let ring = 0; ring < 2; ring++) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(time * (ring === 0 ? 0.0005 : -0.0007) + ring);
        ctx.strokeStyle =
          mode === "wireframe"
            ? "rgba(0, 240, 255, 0.55)"
            : ring === 0
              ? "rgba(74, 222, 128, 0.55)"
              : "rgba(0, 240, 255, 0.45)";
        ctx.lineWidth = ring === 0 ? 2 : 1.2;
        ctx.setLineDash(ring === 0 ? [18, 10] : [4, 8]);
        ctx.beginPath();
        ctx.ellipse(0, 0, baseSize * (1.35 + ring * 0.22), baseSize * (0.62 + ring * 0.14), 0.3, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Proyección de la carcasa cúbica 3D
      const projected = cubeVerts.map(([x, y, z]) => project(x, y, z, baseSize, cx, cy));

      // Núcleo emisivo central
      const coreR = baseSize * (0.52 + Math.sin(time * 0.004) * 0.03 + pulse * 0.12);
      if (mode === "render") {
        const coreGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, coreR);
        coreGrad.addColorStop(0, "#fff7ed");
        coreGrad.addColorStop(0.35, "#ff9d2e");
        coreGrad.addColorStop(0.75, "#0e7490");
        coreGrad.addColorStop(1, "rgba(10, 25, 22, 0.9)");
        ctx.fillStyle = coreGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, coreR, 0, Math.PI * 2);
        ctx.fill();
      }

      // Aristas de la estructura 3D
      ctx.lineWidth = mode === "wireframe" ? 1.5 : 2.4;
      for (const [a, b] of cubeEdges) {
        const p1 = projected[a];
        const p2 = projected[b];
        ctx.strokeStyle =
          mode === "wireframe"
            ? "rgba(0, 240, 255, 0.85)"
            : p1.depth + p2.depth > 0
              ? "rgba(74, 222, 128, 0.85)"
              : "rgba(0, 240, 255, 0.42)";
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }

      // Vértices / Nodos de musgo y sensores
      projected.forEach((p, idx) => {
        ctx.fillStyle =
          mode === "wireframe"
            ? "#00f0ff"
            : idx % 2 === 0
              ? "#4ade80"
              : "#ff9d2e";
        ctx.beginPath();
        ctx.arc(p.x, p.y, mode === "wireframe" ? 3 : 4.2 * p.scale, 0, Math.PI * 2);
        ctx.fill();
      });

      // Anillo focal interior estilo lente cibernético
      ctx.strokeStyle = mode === "wireframe" ? "#00f0ff" : "rgba(255, 247, 237, 0.85)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, coreR * 0.65, 0, Math.PI * 2);
      ctx.stroke();

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [mode]);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    dragRef.current.dragging = true;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dragRef.current.dragging) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.rotY += dx * 0.01;
    dragRef.current.rotX += dy * 0.01;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
  };

  const handlePointerUp = () => {
    dragRef.current.dragging = false;
  };

  return (
    <div className="relative flex flex-col items-center">
      {/* Slot del viewport 3D */}
      <div className="relative h-[300px] w-full max-w-[380px] sm:h-[360px]">
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="h-full w-full cursor-grab touch-none active:cursor-grabbing"
        />

        {/* Etiqueta técnica superior */}
        <div className="font-mono-tech pointer-events-none absolute top-2 right-2 rounded border border-cyan-400/30 bg-[#050a08]/75 px-2.5 py-1 text-[10px] tracking-widest text-cyan-300">
          {mode === "render" ? "CORE // PBR PREVIEW" : "MESH // WIREFRAME"}
        </div>

        <div className="font-mono-tech pointer-events-none absolute bottom-2 left-2 text-[10px] text-emerald-300/70">
          ARRASTRA PARA ORBITAR • SLOT RUST/WGPU READY
        </div>
      </div>

      {/* Controles HUD del núcleo */}
      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setMode("render")}
          className={`hud-clip-sm font-mono-tech border px-3 py-1 text-xs transition ${
            mode === "render"
              ? "border-amber-400/70 bg-amber-500/20 text-amber-200"
              : "border-emerald-500/30 bg-emerald-950/40 text-emerald-200/70 hover:border-amber-400/40"
          }`}
        >
          RENDER
        </button>
        <button
          type="button"
          onClick={() => setMode("wireframe")}
          className={`hud-clip-sm font-mono-tech border px-3 py-1 text-xs transition ${
            mode === "wireframe"
              ? "border-cyan-400/70 bg-cyan-500/20 text-cyan-200"
              : "border-emerald-500/30 bg-emerald-950/40 text-emerald-200/70 hover:border-cyan-400/40"
          }`}
        >
          WIREFRAME
        </button>
        <button
          type="button"
          onClick={() => setPulseCount((c) => c + 1)}
          className="hud-clip-sm font-mono-tech border border-emerald-400/50 bg-emerald-500/15 px-3 py-1 text-xs text-emerald-200 transition hover:bg-emerald-500/30"
        >
          ⚡ PULSE
        </button>
      </div>
    </div>
  );
}