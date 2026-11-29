import { useEffect, useState } from "react";

/**
 * Capa de enredaderas laterales con parallax suave.
 * Cuando renderices tus WebP/PNG en Blender, reemplaza los <svg> por <img src="/foliage/liana-izq.webp" ... />
 */
export default function FoliageLayer() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const leftOffset = Math.min(scrollY * 0.14, 140);
  const rightOffset = Math.min(scrollY * 0.1, 110);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-30 overflow-hidden select-none">
      {/* Liana Lateral Izquierda */}
      <div
        style={{ transform: `translate3d(0, ${-leftOffset}px, 0)` }}
        className="animate-vine absolute top-0 left-0 w-[clamp(65px,10vw,175px)] -translate-x-1/3 opacity-75 md:translate-x-0 md:opacity-95"
      >
        <svg viewBox="0 0 160 640" fill="none" className="h-auto w-full drop-shadow-[0_0_12px_rgba(20,83,45,0.85)]">
          <path
            d="M18 0 C 42 95, 8 180, 38 270 C 62 340, 15 430, 44 530 C 56 575, 32 610, 22 640"
            stroke="#166534"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M32 65 C 75 50, 95 70, 115 95 C 80 105, 50 92, 32 65 Z"
            fill="#15803d"
            opacity="0.92"
          />
          <path
            d="M28 155 C 72 135, 110 155, 128 185 C 88 195, 52 185, 28 155 Z"
            fill="#22c55e"
            opacity="0.72"
          />
          <path
            d="M36 260 C 82 245, 118 265, 134 295 C 94 306, 56 292, 36 260 Z"
            fill="#166534"
          />
          <path
            d="M32 370 C 78 358, 108 380, 120 412 C 82 418, 52 404, 32 370 Z"
            fill="#15803d"
            opacity="0.88"
          />
          <path
            d="M42 490 C 80 475, 104 495, 112 525 C 78 532, 54 518, 42 490 Z"
            fill="#4ade80"
            opacity="0.55"
          />
          <circle cx="96" cy="84" r="3" fill="#00f0ff" opacity="0.7" />
          <circle cx="105" cy="282" r="2.5" fill="#ff9d2e" opacity="0.75" />
        </svg>
      </div>

      {/* Liana Lateral Derecha */}
      <div
        style={{ transform: `translate3d(0, ${-rightOffset}px, 0)` }}
        className="animate-vine absolute top-0 right-0 w-[clamp(65px,10vw,175px)] translate-x-1/3 opacity-75 md:translate-x-0 md:opacity-95"
      >
        <svg viewBox="0 0 160 640" fill="none" className="h-auto w-full -scale-x-100 drop-shadow-[0_0_12px_rgba(20,83,45,0.85)]">
          <path
            d="M18 0 C 48 110, 14 210, 42 310 C 66 390, 22 480, 40 600"
            stroke="#14532d"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M34 90 C 76 74, 112 96, 126 125 C 86 135, 54 120, 34 90 Z"
            fill="#15803d"
          />
          <path
            d="M28 215 C 72 200, 102 222, 118 250 C 80 258, 48 244, 28 215 Z"
            fill="#22c55e"
            opacity="0.65"
          />
          <path
            d="M40 345 C 84 330, 120 355, 132 388 C 92 396, 58 378, 40 345 Z"
            fill="#166534"
          />
          <path
            d="M34 468 C 72 454, 98 475, 108 502 C 74 510, 48 495, 34 468 Z"
            fill="#4ade80"
            opacity="0.5"
          />
          <circle cx="94" cy="112" r="2.8" fill="#4ade80" opacity="0.8" />
          <circle cx="98" cy="368" r="2.5" fill="#00f0ff" opacity="0.7" />
        </svg>
      </div>
    </div>
  );
}