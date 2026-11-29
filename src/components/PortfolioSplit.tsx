import { useState } from "react";
import { DEV_PROJECTS, VISUAL_PROJECTS } from "../data/projects";

type DevTab = "diagnostico" | "performance" | "arquitectura";
type VisualTab = "visor" | "specs" | "meta";

export default function PortfolioSplit() {
  const [devIdx, setDevIdx] = useState(0);
  const [devTab, setDevTab] = useState<DevTab>("diagnostico");

  const [visIdx, setVisIdx] = useState(0);
  const [visTab, setVisTab] = useState<VisualTab>("visor");
  const [sliderPos, setSliderPos] = useState(52);

  const devProject = DEV_PROJECTS[devIdx];
  const visProject = VISUAL_PROJECTS[visIdx];

  return (
    <section id="proyectos" className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      {/* Encabezado de sección */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-emerald-500/25 pb-4">
        <div className="flex items-center gap-3">
          <span className="h-6 w-1 bg-cyan-400 shadow-[0_0_10px_#00f0ff]" />
          <h2 className="font-display text-xl font-bold tracking-[0.15em] text-emerald-50 sm:text-2xl">
            PROYECTOS / PORTAFOLIO
          </h2>
        </div>
        <span className="font-mono-tech text-xs tracking-widest text-emerald-400/80">
          DUAL PIPELINE // CODE &amp; 3D VISUALIZATION
        </span>
      </div>

      {/* Grilla Dual */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* ================= BLOQUE 1: PROGRAMACIÓN ================= */}
        <div className="flex flex-col gap-4">
          <div className="hud-clip-sm inline-flex self-start border border-cyan-400/50 bg-cyan-500/10 px-4 py-1.5">
            <span className="font-mono-tech text-xs font-semibold tracking-[0.18em] text-cyan-200">
              [ PROG / BAJO NIVEL ]
            </span>
          </div>

          <article className="hud-panel hud-clip relative flex h-full flex-col justify-between p-5 sm:p-6">
            {/* Musgo decorativo anclado a la tarjeta (viaja con ella en responsive) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 120 70"
              className="pointer-events-none absolute -bottom-3 -left-3 z-20 w-24 opacity-85 select-none"
            >
              <path
                d="M6 64 C 22 30, 52 24, 72 48 C 84 26, 104 34, 114 64 Z"
                fill="#15803d"
              />
              <path
                d="M14 64 C 26 42, 46 38, 60 64 Z"
                fill="#4ade80"
                opacity="0.65"
              />
            </svg>

            <div>
              {/* Cabecera + Pestañas */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-emerald-500/20 pb-3">
                <h3 className="font-display text-base font-bold tracking-wider text-emerald-100">
                  PROGRAMACIÓN
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      ["diagnostico", "DIAGNÓSTICO"],
                      ["performance", "PERFORMANCE"],
                      ["arquitectura", "ARQ"],
                    ] as const
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setDevTab(key)}
                      className={`font-mono-tech rounded border px-2 py-0.5 text-[10px] tracking-wider transition ${
                        devTab === key
                          ? "border-cyan-400 bg-cyan-500/20 text-cyan-200"
                          : "border-emerald-500/25 text-emerald-300/70 hover:border-cyan-400/40"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Contenido según pestaña */}
              <div className="min-h-[220px] rounded border border-emerald-500/20 bg-[#040907]/90 p-4">
                {devTab === "diagnostico" && (
                  <pre className="font-mono-tech overflow-x-auto text-xs leading-relaxed text-cyan-200/90">
                    <code>{devProject.codeSnippet}</code>
                  </pre>
                )}

                {devTab === "performance" && (
                  <div className="space-y-4 py-1">
                    {devProject.metrics.map((m) => (
                      <div key={m.label}>
                        <div className="font-mono-tech mb-1 flex justify-between text-xs">
                          <span className="text-emerald-200/80">{m.label}</span>
                          <span className="text-cyan-300">{m.value}</span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded bg-emerald-950">
                          <div
                            style={{ width: `${m.percent}%` }}
                            className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {devTab === "arquitectura" && (
                  <ul className="space-y-2.5 py-1 text-sm text-emerald-100/90">
                    {devProject.architecture.map((step, i) => (
                      <li key={step} className="flex items-start gap-2.5">
                        <span className="font-mono-tech mt-0.5 text-xs text-cyan-400">
                          0{i + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Etiquetas Stack */}
              <div className="mt-4 flex flex-wrap gap-2">
                {devProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-tech rounded border border-emerald-500/30 bg-emerald-950/50 px-2.5 py-0.5 text-[11px] text-emerald-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer tarjeta + Selector de proyecto */}
            <div className="relative z-10 mt-5 flex items-center justify-between border-t border-emerald-500/20 pt-3">
              <div>
                <p className="font-display text-sm font-semibold tracking-wide text-cyan-100">
                  {devProject.title}
                </p>
                <p className="text-xs text-emerald-200/65">{devProject.subtitle}</p>
              </div>
              <div className="flex items-center gap-2">
                {DEV_PROJECTS.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    aria-label={`Ver proyecto ${p.title}`}
                    onClick={() => setDevIdx(idx)}
                    className={`h-2.5 w-2.5 rounded-full transition ${
                      devIdx === idx
                        ? "scale-110 bg-cyan-400 shadow-[0_0_8px_#00f0ff]"
                        : "bg-emerald-800 hover:bg-emerald-500"
                    }`}
                  />
                ))}
              </div>
            </div>
          </article>
        </div>

        {/* ================= BLOQUE 2: DISEÑO & 3D ================= */}
        <div className="flex flex-col gap-4">
          <div className="hud-clip-sm inline-flex self-start border border-amber-400/50 bg-amber-500/10 px-4 py-1.5">
            <span className="font-mono-tech text-xs font-semibold tracking-[0.18em] text-amber-200">
              [ VISUALIZACIÓN 3D / VR ]
            </span>
          </div>

          <article className="hud-panel hud-clip relative flex h-full flex-col justify-between p-5 sm:p-6">
            {/* Helecho decorativo anclado a la esquina inferior derecha */}
            <svg
              aria-hidden="true"
              viewBox="0 0 120 70"
              className="pointer-events-none absolute -right-3 -bottom-3 z-20 w-24 -scale-x-100 opacity-85 select-none"
            >
              <path
                d="M6 64 C 24 26, 56 20, 76 48 C 88 28, 104 38, 114 64 Z"
                fill="#166534"
              />
              <path
                d="M16 64 C 30 40, 48 36, 62 64 Z"
                fill="#22c55e"
                opacity="0.6"
              />
            </svg>

            <div>
              {/* Cabecera + Pestañas */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-emerald-500/20 pb-3">
                <h3 className="font-display text-base font-bold tracking-wider text-emerald-100">
                  DISEÑO &amp; 3D
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      ["visor", "RENDER / WIRE"],
                      ["specs", "SPECS"],
                      ["meta", "META"],
                    ] as const
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setVisTab(key)}
                      className={`font-mono-tech rounded border px-2 py-0.5 text-[10px] tracking-wider transition ${
                        visTab === key
                          ? "border-amber-400 bg-amber-500/20 text-amber-200"
                          : "border-emerald-500/25 text-emerald-300/70 hover:border-amber-400/40"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Visor Comparador Render vs Wireframe */}
              <div className="min-h-[220px] overflow-hidden rounded border border-emerald-500/20 bg-[#040907]">
                {visTab === "visor" && (
                  <div className="relative h-[220px] w-full select-none">
                    {/* Capa Base: Render Atmosférico (reemplaza el SVG por <img src="/renders/tu-render.webp" />) */}
                    <div
                      className="absolute inset-0 flex items-center justify-center"
                      style={{
                        background:
                          "linear-gradient(135deg, #071913 0%, #102a1f 45%, #1d3628 70%, #091318 100%)",
                      }}
                    >
                      <svg viewBox="0 0 400 220" className="h-full w-full">
                        <defs>
                          <linearGradient id="sunBeam" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor={visProject.accent} stopOpacity="0.35" />
                            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        <polygon points="0,0 190,0 320,220 90,220" fill="url(#sunBeam)" />
                        <polygon points="35,180 140,75 265,95 290,180" fill="#132a22" stroke="#4ade80" strokeOpacity="0.35" />
                        <polygon points="140,75 265,95 360,155 290,180" fill="#0d1e1b" />
                        <rect x="160" y="110" width="52" height="32" fill="#00f0ff" fillOpacity="0.22" stroke="#00f0ff" strokeOpacity="0.6" />
                        <path d="M90,180 Q130,130 165,180 T250,180 T350,180" fill="#15803d" opacity="0.7" />
                      </svg>
                      <span className="font-mono-tech absolute top-2 left-2 rounded bg-black/65 px-2 py-0.5 text-[10px] text-amber-300">
                        RENDER FINAL PBR
                      </span>
                    </div>

                    {/* Capa Superior Recortada: Wireframe 3D */}
                    <div
                      style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                      className="absolute inset-0 bg-[#040c10]"
                    >
                      <svg viewBox="0 0 400 220" className="h-full w-full">
                        {/* Grilla de perspectiva */}
                        {Array.from({ length: 12 }).map((_, i) => (
                          <line
                            key={`v-${i}`}
                            x1={i * 36}
                            y1="0"
                            x2={i * 36}
                            y2="220"
                            stroke="#00f0ff"
                            strokeOpacity="0.14"
                          />
                        ))}
                        {Array.from({ length: 7 }).map((_, i) => (
                          <line
                            key={`h-${i}`}
                            x1="0"
                            y1={i * 35}
                            x2="400"
                            y2={i * 35}
                            stroke="#00f0ff"
                            strokeOpacity="0.14"
                          />
                        ))}
                        <polygon
                          points="35,180 140,75 265,95 290,180"
                          fill="none"
                          stroke="#00f0ff"
                          strokeWidth="1.5"
                        />
                        <line x1="140" y1="75" x2="290" y2="180" stroke="#00f0ff" strokeDasharray="4 4" />
                        <line x1="35" y1="180" x2="265" y2="95" stroke="#00f0ff" strokeDasharray="4 4" />
                        <polygon
                          points="140,75 265,95 360,155 290,180"
                          fill="none"
                          stroke="#4ade80"
                          strokeWidth="1.2"
                        />
                        <rect x="160" y="110" width="52" height="32" fill="none" stroke="#ff9d2e" strokeWidth="1.4" />
                      </svg>
                      <span className="font-mono-tech absolute top-2 right-2 rounded bg-black/75 px-2 py-0.5 text-[10px] text-cyan-300">
                        WIREFRAME MESH
                      </span>
                    </div>

                    {/* Línea divisoria + Control deslizante */}
                    <div
                      style={{ left: `${sliderPos}%` }}
                      className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-cyan-300 shadow-[0_0_10px_#00f0ff]"
                    />
                    <input
                      type="range"
                      min={5}
                      max={95}
                      value={sliderPos}
                      aria-label="Comparar wireframe y render final"
                      onChange={(e) => setSliderPos(Number(e.target.value))}
                      className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
                    />
                    <div className="font-mono-tech pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 rounded bg-black/75 px-2.5 py-0.5 text-[10px] text-emerald-200/80">
                      ◀ DESLIZA PARA COMPARAR ▶
                    </div>
                  </div>
                )}

                {visTab === "specs" && (
                  <div className="grid grid-cols-2 gap-3 p-4 text-xs">
                    <div className="rounded border border-emerald-500/20 bg-emerald-950/30 p-3">
                      <span className="font-mono-tech block text-[10px] text-emerald-400">MOTOR</span>
                      <span className="mt-1 block font-semibold text-emerald-50">{visProject.engine}</span>
                    </div>
                    <div className="rounded border border-emerald-500/20 bg-emerald-950/30 p-3">
                      <span className="font-mono-tech block text-[10px] text-emerald-400">RESOLUCIÓN</span>
                      <span className="mt-1 block font-semibold text-emerald-50">{visProject.resolution}</span>
                    </div>
                    <div className="rounded border border-emerald-500/20 bg-emerald-950/30 p-3">
                      <span className="font-mono-tech block text-[10px] text-emerald-400">GEOMETRÍA</span>
                      <span className="mt-1 block font-semibold text-emerald-50">{visProject.polycount}</span>
                    </div>
                    <div className="rounded border border-emerald-500/20 bg-emerald-950/30 p-3">
                      <span className="font-mono-tech block text-[10px] text-emerald-400">TIEMPO / PIPELINE</span>
                      <span className="mt-1 block font-semibold text-emerald-50">{visProject.renderTime}</span>
                    </div>
                  </div>
                )}

                {visTab === "meta" && (
                  <div className="p-4">
                    <span className="font-mono-tech text-[11px] text-amber-300">
                      {visProject.category}
                    </span>
                    <p className="mt-2 text-sm leading-relaxed text-emerald-100/85">
                      {visProject.description}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <span className="font-mono-tech rounded border border-amber-500/30 bg-amber-950/40 px-2.5 py-0.5 text-[11px] text-amber-200">
                  {visProject.engine}
                </span>
                <span className="font-mono-tech rounded border border-emerald-500/30 bg-emerald-950/50 px-2.5 py-0.5 text-[11px] text-emerald-300">
                  {visProject.category}
                </span>
              </div>
            </div>

            {/* Footer tarjeta + Selector */}
            <div className="relative z-10 mt-5 flex items-center justify-between border-t border-emerald-500/20 pt-3">
              <div>
                <p className="font-display text-sm font-semibold tracking-wide text-amber-100">
                  {visProject.title}
                </p>
                <p className="text-xs text-emerald-200/65">{visProject.resolution}</p>
              </div>
              <div className="flex items-center gap-2">
                {VISUAL_PROJECTS.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    aria-label={`Ver proyecto 3D ${p.title}`}
                    onClick={() => setVisIdx(idx)}
                    className={`h-2.5 w-2.5 rounded-full transition ${
                      visIdx === idx
                        ? "scale-110 bg-amber-400 shadow-[0_0_8px_#ff9d2e]"
                        : "bg-emerald-800 hover:bg-amber-500/70"
                    }`}
                  />
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}