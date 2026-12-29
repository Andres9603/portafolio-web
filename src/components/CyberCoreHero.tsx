import { useEffect, useRef, useState } from "react";
import { asset } from "../lib/asset";

/**
 * Pieza escultórica del Hero: núcleo biomecánico flotante con iluminación dual
 * (ámbar en la lente + bioluminiscencia jade al costado), parallax 3D e impulso interactivo.
 * Cuando tu motor en Rust (wgpu + WASM) esté listo, puedes montar su <canvas> dentro de `.core-stage`.
 */
export default function CyberCoreHero() {
  const artRef = useRef<HTMLImageElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);
  const [pulsing, setPulsing] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const tick = () => {
      cur.x += (target.x - cur.x) * 0.06;
      cur.y += (target.y - cur.y) * 0.06;
      if (artRef.current) {
        artRef.current.style.transform = `perspective(950px) rotateY(${cur.x * 8}deg) rotateX(${-cur.y * 6}deg) translate3d(${cur.x * 12}px, ${cur.y * 9}px, 0)`;
      }
      if (hudRef.current) {
        hudRef.current.style.transform = `translate3d(${cur.x * -8}px, ${cur.y * -6}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  const triggerPulse = () => {
    setPulsing(false);
    requestAnimationFrame(() => setPulsing(true));
  };

  return (
    <div
      onClick={triggerPulse}
      role="img"
      aria-label="Núcleo biomecánico interactivo"
      className="core-stage group relative mx-auto aspect-square w-full max-w-[340px] cursor-pointer select-none sm:max-w-[440px] lg:max-w-[500px]"
    >
      {/* Resplandor bioluminiscente dual: lente ámbar (izq) + musgo cian-jade (der) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[6%] rounded-full blur-3xl transition-opacity duration-500 group-hover:opacity-100"
        style={{
          opacity: 0.9,
          background:
            "radial-gradient(circle at 34% 52%, rgb(242 169 59 / 0.52), transparent 48%), radial-gradient(circle at 78% 44%, rgb(79 224 192 / 0.34), transparent 46%), radial-gradient(circle at 55% 78%, rgb(185 224 90 / 0.18), transparent 45%)",
        }}
      />

      {/* Onda expansiva al hacer clic */}
      {pulsing && (
        <span
          aria-hidden="true"
          onAnimationEnd={() => setPulsing(false)}
          className="pointer-events-none absolute inset-[16%] animate-ping rounded-full border-2 border-jade/70 shadow-[0_0_30px_#4fe0c0]"
        />
      )}

      {/* Arcos HUD sutiles detrás de la escultura */}
      <div ref={hudRef} aria-hidden="true" className="pointer-events-none absolute inset-[4%] opacity-75">
        <svg viewBox="0 0 400 400" className="animate-spin-slow h-full w-full">
          <circle
            cx="200"
            cy="200"
            r="188"
            fill="none"
            stroke="rgb(79 224 192 / 0.16)"
            strokeWidth="1"
            strokeDasharray="6 14"
          />
          <path
            d="M 345 80 A 188 188 0 0 1 384 238"
            fill="none"
            stroke="rgb(79 224 192 / 0.65)"
            strokeWidth="2"
          />
          <path
            d="M 54 318 A 188 188 0 0 1 22 145"
            fill="none"
            stroke="rgb(242 169 59 / 0.55)"
            strokeWidth="1.8"
          />
        </svg>
      </div>

      {/* Partículas luminosas alrededor del núcleo */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <span className="absolute top-[16%] left-[14%] h-2 w-2 rounded-full bg-lichen shadow-[0_0_10px_#b9e05a]" />
        <span className="absolute top-[28%] right-[9%] h-2.5 w-2.5 rounded-full bg-jade shadow-[0_0_12px_#4fe0c0]" />
        <span className="absolute bottom-[22%] left-[18%] h-2 w-2 rounded-full bg-ember shadow-[0_0_12px_#f2a93b]" />
        <span className="absolute right-[16%] bottom-[18%] h-1.5 w-1.5 rounded-full bg-ember-soft shadow-[0_0_10px_#ffd796]" />
      </div>

      {/* Escultura principal grande y dominante */}
      <div className="animate-float absolute -inset-[2%] sm:inset-0">
        <img
          ref={artRef}
          src={asset("img/hero-core.webp")}
          alt="Núcleo mecánico esférico cubierto de musgo y enredaderas con una lente ámbar luminosa"
          width={758}
          height={921}
          fetchPriority="high"
          className="h-full w-full object-contain drop-shadow-[0_32px_45px_rgb(0_0_0/0.85)] will-change-transform"
        />
      </div>
    </div>
  );
}
