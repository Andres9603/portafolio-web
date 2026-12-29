import { useEffect, useRef } from "react";
import { asset } from "../lib/asset";

/**
 * Marco biomecánico lateral: cables oxidados + lianas colgantes en los bordes superiores.
 * Se retiran suavemente al hacer scroll para despejar la lectura.
 */
export default function FoliageLayer() {
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      if (leftRef.current) leftRef.current.style.transform = `translate3d(0, ${-Math.min(y * 0.4, 380)}px, 0)`;
      if (rightRef.current) rightRef.current.style.transform = `translate3d(0, ${-Math.min(y * 0.32, 380)}px, 0)`;
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-40 hidden overflow-hidden select-none sm:block">
      {/* Cables superiores de esquina (como el referente) */}
      <svg viewBox="0 0 420 180" fill="none" className="absolute top-0 left-0 w-[26vw] max-w-[360px] opacity-80">
        <path d="M-10 115 C 90 95, 185 45, 250 -10" stroke="#1b2924" strokeWidth="7" />
        <path d="M-10 115 C 90 95, 185 45, 250 -10" stroke="#5b3a25" strokeWidth="2" opacity="0.65" />
        <path d="M-10 68 C 65 56, 130 28, 175 -10" stroke="#15211d" strokeWidth="5" />
      </svg>
      <svg viewBox="0 0 420 180" fill="none" className="absolute top-0 right-0 w-[22vw] max-w-[300px] -scale-x-100 opacity-70">
        <path d="M-10 95 C 85 78, 165 36, 220 -10" stroke="#182520" strokeWidth="6" />
        <path d="M-10 95 C 85 78, 165 36, 220 -10" stroke="#4d7a42" strokeWidth="1.5" opacity="0.5" />
      </svg>

      {/* Liana izquierda */}
      <div ref={leftRef} className="absolute -top-6 -left-[3.5vw] w-[clamp(115px,13.5vw,235px)] will-change-transform">
        <img
          src={asset("img/vine-hang.webp")}
          alt=""
          className="animate-vine w-full opacity-92 brightness-[0.72] drop-shadow-[0_22px_32px_rgb(0_0_0/0.85)]"
        />
      </div>

      {/* Liana derecha */}
      <div ref={rightRef} className="absolute -top-8 -right-[4vw] w-[clamp(95px,11vw,195px)] will-change-transform">
        <img
          src={asset("img/vine-hang.webp")}
          alt=""
          className="animate-vine w-full -scale-x-100 opacity-85 brightness-[0.65] drop-shadow-[0_22px_32px_rgb(0_0_0/0.85)] [animation-delay:-4s]"
        />
      </div>
    </div>
  );
}
