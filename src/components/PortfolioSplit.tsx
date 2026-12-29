import { useState, type ReactNode } from "react";
import { DEV_PROJECTS, VISUAL_PROJECTS, type DevProject, type VisualProject } from "../data/projects";
import { asset } from "../lib/asset";

type DevTab = "codigo" | "rendimiento" | "arquitectura";
type VisualTab = "visor" | "specs" | "info";

export default function PortfolioSplit() {
  return (
    <section id="proyectos" className="relative z-10 mx-auto max-w-7xl px-4 pt-4 pb-20 sm:px-6 lg:px-8">
      <div className="relative">
        {/* Musgo orgánico sobre el borde superior del chasis (sin tapar el título) */}
        <img
          src={asset("img/moss-drape.webp")}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="pointer-events-none absolute -top-4 left-3 z-20 w-52 select-none opacity-95 drop-shadow-[0_6px_14px_rgb(0_0_0/0.8)] sm:-top-5 sm:left-6 sm:w-72"
        />

        <div className="plate plate-lg px-4 pt-9 pb-10 shadow-[0_24px_70px_rgb(0_0_0/0.8)] sm:px-7 sm:pt-11 lg:px-9">
          {/* Cabecera estilo ventana HUD del referente */}
          <header className="relative mb-7 flex flex-wrap items-center justify-between gap-4 border-b border-steel-700/90 pb-4">
            <div className="flex items-center gap-3">
              <span className="h-6 w-1 rounded-xs bg-jade shadow-[0_0_12px_#4fe0c0]" />
              <h2 className="font-display text-lg font-extrabold tracking-[0.09em] text-bone sm:text-2xl">
                PROYECTOS <span className="text-jade/70">/</span> PORTAFOLIO
              </h2>
            </div>

            <div className="flex items-center gap-4">
              <span className="hidden font-mono text-[11px] tracking-[0.18em] text-fog md:inline">
                DUAL PIPELINE // BAJO NIVEL &amp; ARCHVIZ
              </span>
              {/* Controles de ventana HUD */}
              <div aria-hidden="true" className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-[2px] border border-ember/70 bg-ember/35 shadow-[0_0_6px_rgb(242_169_59/0.5)]" />
                <span className="h-2.5 w-2.5 rounded-[2px] border border-ember/50 bg-ember/15" />
                <span className="h-2.5 w-2.5 rounded-[2px] border border-steel-500 bg-void/60" />
              </div>
            </div>
          </header>

          {/* Fondo de grilla técnica tras las insignias */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="tech-grid pointer-events-none absolute inset-x-0 -top-4 h-36 [mask-image:radial-gradient(ellipse_75%_85%_at_50%_30%,black,transparent)]"
            />

            <div className="relative grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-8">
              <DevColumn />
              <VisualColumn />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ====================================================================== */
/*  Piezas compartidas                                                     */
/* ====================================================================== */

function CategoryPill({ tone, children }: { tone: "jade" | "ember"; children: ReactNode }) {
  const isJade = tone === "jade";
  return (
    <div className="mb-5 flex justify-center">
      <div className="relative">
        <img
          src={asset("img/moss-patch.webp")}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className={`pointer-events-none absolute -top-3.5 z-0 w-20 select-none opacity-95 drop-shadow-[0_4px_8px_rgb(0_0_0/0.75)] ${
            isJade ? "-left-4" : "-right-4 -scale-x-100"
          }`}
        />
        <div
          className={`relative z-10 rounded-md border px-5 py-2 font-sans text-sm font-bold tracking-[0.16em] uppercase backdrop-blur-sm sm:px-7 sm:text-[15px] ${
            isJade
              ? "glow-jade border-jade/85 bg-gradient-to-b from-[#10332c]/95 via-[#0b241f]/95 to-[#06110f]/95 text-jade-soft shadow-[0_0_26px_rgb(79_224_192/0.38),inset_0_0_16px_rgb(79_224_192/0.2)]"
              : "glow-ember border-ember/85 bg-gradient-to-b from-[#332410]/95 via-[#22180b]/95 to-[#100c06]/95 text-ember-soft shadow-[0_0_26px_rgb(242_169_59/0.38),inset_0_0_16px_rgb(242_169_59/0.2)]"
          }`}
        >
          [ {children} ]
        </div>
      </div>
    </div>
  );
}

function Tabs<T extends string>({
  tabs,
  active,
  onChange,
  tone,
}: {
  tabs: readonly (readonly [T, string])[];
  active: T;
  onChange: (t: T) => void;
  tone: "jade" | "ember";
}) {
  const on =
    tone === "jade"
      ? "border-jade/85 bg-jade/18 text-jade-soft shadow-[0_0_12px_rgb(79_224_192/0.28)]"
      : "border-ember/85 bg-ember/18 text-ember-soft shadow-[0_0_12px_rgb(242_169_59/0.28)]";
  return (
    <div role="tablist" className="flex flex-wrap gap-1.5">
      {tabs.map(([key, label]) => (
        <button
          key={key}
          role="tab"
          type="button"
          aria-selected={active === key}
          onClick={() => onChange(key)}
          className={`cursor-pointer rounded-[4px] border px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.12em] transition ${
            active === key ? on : "border-steel-700 bg-void/50 text-fog hover:border-steel-500 hover:text-bone"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

function Pager({
  count,
  index,
  onChange,
  tone,
  label,
}: {
  count: number;
  index: number;
  onChange: (i: number) => void;
  tone: "jade" | "ember";
  label: string;
}) {
  const dotOn = tone === "jade" ? "bg-jade shadow-[0_0_10px_#4fe0c0]" : "bg-ember shadow-[0_0_10px_#f2a93b]";
  const dotRing = tone === "jade" ? "border-jade/45 hover:border-jade" : "border-ember/45 hover:border-ember";
  const btn =
    "grid h-7 w-7 cursor-pointer place-items-center rounded-[3px] border border-steel-700 bg-void/50 text-fog transition hover:border-steel-500 hover:text-bone";
  return (
    <div className="flex shrink-0 items-center gap-2">
      <button type="button" aria-label={`${label} anterior`} className={btn} onClick={() => onChange((index - 1 + count) % count)}>
        <Chevron dir="left" />
      </button>
      <div className="flex items-center gap-1.5 px-0.5">
        {Array.from({ length: count }).map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`${label} ${i + 1}`}
            aria-current={i === index}
            onClick={() => onChange(i)}
            className={`h-2.5 w-2.5 cursor-pointer rounded-full border transition-all ${
              i === index ? `scale-110 border-transparent ${dotOn}` : `bg-transparent ${dotRing}`
            }`}
          />
        ))}
      </div>
      <button type="button" aria-label={`${label} siguiente`} className={btn} onClick={() => onChange((index + 1) % count)}>
        <Chevron dir="right" />
      </button>
    </div>
  );
}

function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-none stroke-current stroke-2" aria-hidden="true">
      <path d={dir === "left" ? "M10 3 5 8l5 5" : "M6 3l5 5-5 5"} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Fern({ side }: { side: "left" | "right" }) {
  return (
    <img
      src={asset("img/fern-cluster.webp")}
      alt=""
      aria-hidden="true"
      loading="lazy"
      className={`pointer-events-none absolute -bottom-6 z-20 w-28 select-none drop-shadow-[0_12px_20px_rgb(0_0_0/0.85)] sm:w-36 ${
        side === "left" ? "-left-5 sm:-left-7" : "-right-5 -scale-x-100 sm:-right-7"
      }`}
    />
  );
}

/* ====================================================================== */
/*  Columna 1: Programación                                                */
/* ====================================================================== */

function DevColumn() {
  const [idx, setIdx] = useState(0);
  const [tab, setTab] = useState<DevTab>("codigo");
  const p = DEV_PROJECTS[idx];

  return (
    <div className="flex min-w-0 flex-col">
      <CategoryPill tone="jade">PROG / BAJO NIVEL</CategoryPill>
      <div className="relative flex-1">
        {/* Musgo orgánico asomando tras el borde superior de la tarjeta */}
        <img
          src={asset("img/moss-patch.webp")}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="pointer-events-none absolute -top-3.5 left-4 z-0 w-24 select-none opacity-90 drop-shadow-[0_4px_10px_rgb(0_0_0/0.75)]"
        />

        <article className="relative z-10 flex h-full flex-col rounded-lg border border-jade/35 bg-gradient-to-b from-[#0d1c19]/95 to-[#060e0c]/95 p-4 shadow-[0_14px_40px_rgb(0_0_0/0.65),inset_0_0_24px_rgb(79_224_192/0.05)] sm:p-5">
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2.5">
            <h3 className="font-display text-base font-bold tracking-[0.08em] text-bone sm:text-lg">PROGRAMACIÓN</h3>
            <Tabs
              tone="jade"
              active={tab}
              onChange={setTab}
              tabs={[
                ["codigo", "DIAGNÓSTICO"],
                ["rendimiento", "PERFORMANCE"],
                ["arquitectura", "ARQ"],
              ] as const}
            />
          </div>

          <div className="h-[295px] overflow-hidden rounded-md border border-jade/25 bg-[#040908] sm:h-[315px]">
            {tab === "codigo" && <CodeEditor project={p} />}
            {tab === "rendimiento" && <Metrics project={p} />}
            {tab === "arquitectura" && <Architecture project={p} />}
          </div>

          <div className="mt-3.5 flex flex-wrap gap-1.5 pl-16 sm:pl-20">
            {p.stack.map((t) => (
              <span key={t} className="rounded-[3px] border border-jade/25 bg-jade/8 px-2 py-0.5 font-mono text-[10px] tracking-wider text-jade-soft/90">
                {t}
              </span>
            ))}
          </div>

          <footer className="mt-3.5 flex items-center justify-between gap-3 border-t border-steel-700/80 pt-3.5 pl-16 sm:pl-20">
            <div className="min-w-0">
              <p className="font-display truncate text-xs font-bold tracking-[0.06em] text-jade-soft sm:text-sm">{p.title}</p>
              <p className="truncate text-xs text-fog">{p.subtitle}</p>
            </div>
            <Pager count={DEV_PROJECTS.length} index={idx} onChange={setIdx} tone="jade" label="Proyecto" />
          </footer>
        </article>
        <Fern side="left" />
      </div>
    </div>
  );
}

function CodeEditor({ project }: { project: DevProject }) {
  const lines = project.codeSnippet.split("\n");
  return (
    <div className="flex h-full flex-col">
      {/* Barra superior estilo IDE */}
      <div className="flex items-center gap-2.5 border-b border-steel-700/80 bg-[#0a1412] px-3 py-1.5">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rust" />
          <span className="h-2.5 w-2.5 rounded-full bg-ember/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-jade/80" />
        </div>
        <span className="rounded-t-[3px] border-x border-t border-jade/30 bg-[#040908] px-2.5 py-0.5 font-mono text-[11px] text-jade-soft">
          {project.file}
        </span>
        <span className="ml-auto font-mono text-[10px] text-fog">⎇ main</span>
      </div>

      <div className="flex min-h-0 flex-1">
        {/* Barra lateral de iconos IDE */}
        <div aria-hidden="true" className="hidden w-7 shrink-0 flex-col items-center gap-3 border-r border-steel-800 bg-[#07100e] py-2.5 text-steel-500 sm:flex">
          <span className="h-3.5 w-3.5 rounded-[2px] border border-jade/70 bg-jade/15" />
          <span className="h-3 w-3 rounded-full border border-steel-500" />
          <span className="h-3 w-3 rotate-45 border border-steel-500" />
        </div>

        {/* Árbol de archivos */}
        <aside className="hidden w-36 shrink-0 border-r border-steel-800 bg-[#07100e]/70 py-2 font-mono text-[10.5px] sm:block">
          <p className="px-2.5 pb-1 text-[9px] tracking-[0.22em] text-steel-500">WORKSPACE</p>
          {project.tree.map((f, i) => {
            const isActive = f.trim() === project.file;
            const isDir = f.trim().endsWith("/");
            return (
              <div
                key={i}
                className={`truncate px-2.5 py-[2.5px] whitespace-pre ${
                  isActive ? "border-l-2 border-jade bg-jade/12 text-jade-soft" : isDir ? "text-fog" : "text-bone/60"
                }`}
              >
                {f.slice(0, f.length - f.trimStart().length)}
                {isDir ? "▸ " : "· "}
                {f.trim()}
              </div>
            );
          })}
        </aside>

        {/* Código */}
        <pre className="min-w-0 flex-1 overflow-auto py-2.5 font-mono text-[11px] leading-[1.68]">
          <code>
            {lines.map((line, i) => (
              <div key={i} className="flex hover:bg-jade/5">
                <span className="w-8 shrink-0 pr-2.5 text-right text-steel-500 select-none">{i + 1}</span>
                <span className="pr-4 whitespace-pre text-bone/90">{highlight(line)}</span>
              </div>
            ))}
          </code>
        </pre>
      </div>

      {/* Barra de estado */}
      <div className="flex justify-between border-t border-jade/20 bg-jade-deep/35 px-3 py-1 font-mono text-[10px] text-jade-soft/90">
        <span>● {project.lang} // ZERO-COST</span>
        <span>UTF-8 · {lines.length} LOC</span>
      </div>
    </div>
  );
}

const TOKEN_RE =
  /(\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`[^`]*`)|\b(\d+(?:\.\d+)?)\b|\b(pub|fn|let|mut|const|async|await|export|function|return|if|else|throw|new|use|impl|struct|for|in|self|Some|None|true|false|import|from|type|interface|default)\b|\b([A-Z][A-Za-z0-9_]*)\b|\b([a-z_][A-Za-z0-9_]*)(?=\s*\()/g;

function highlight(line: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  TOKEN_RE.lastIndex = 0;
  while ((m = TOKEN_RE.exec(line))) {
    if (m.index > last) out.push(line.slice(last, m.index));
    const cls = m[1] ? "tok-com" : m[2] ? "tok-str" : m[3] ? "tok-num" : m[4] ? "tok-kw" : m[5] ? "tok-ty" : "tok-fn";
    out.push(
      <span key={m.index} className={cls}>
        {m[0]}
      </span>,
    );
    last = m.index + m[0].length;
  }
  if (last < line.length) out.push(line.slice(last));
  return out;
}

function Metrics({ project }: { project: DevProject }) {
  return (
    <div className="tech-grid flex h-full flex-col justify-center gap-5 p-5 sm:p-6">
      {project.metrics.map((m) => {
        const filled = Math.round(m.percent / 5);
        return (
          <div key={m.label}>
            <div className="mb-2 flex items-baseline justify-between gap-3 font-mono text-[11px]">
              <span className="tracking-[0.12em] text-fog uppercase">{m.label}</span>
              <span className="font-semibold text-jade-soft">{m.value}</span>
            </div>
            <div className="flex gap-[3px]">
              {Array.from({ length: 20 }).map((_, i) => (
                <span
                  key={i}
                  className={`h-3 flex-1 skew-x-[-20deg] ${
                    i < filled ? (i > 16 ? "bg-lichen shadow-[0_0_6px_#b9e05a]" : "bg-jade/80") : "bg-steel-800"
                  }`}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Architecture({ project }: { project: DevProject }) {
  return (
    <ol className="relative flex h-full flex-col justify-center gap-3.5 p-5 sm:p-6">
      <span aria-hidden="true" className="absolute top-11 bottom-11 left-[2.1rem] w-px bg-gradient-to-b from-jade/60 via-jade/30 to-ember/60 sm:left-[2.35rem]" />
      {project.architecture.map((step, i) => {
        const [head, tail] = step.split("->").map((s) => s.trim());
        return (
          <li key={step} className="relative flex items-start gap-3.5">
            <span className="relative z-10 grid h-7 w-7 shrink-0 place-items-center rounded-[3px] border border-jade/50 bg-void font-mono text-[11px] font-semibold text-jade">
              0{i + 1}
            </span>
            <div className="pt-0.5 text-sm leading-snug">
              <span className="text-bone">{head}</span>
              {tail && (
                <>
                  <span className="mx-2 font-mono text-ember">→</span>
                  <span className="text-fog">{tail}</span>
                </>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/* ====================================================================== */
/*  Columna 2: Diseño & 3D                                                 */
/* ====================================================================== */

function VisualColumn() {
  const [idx, setIdx] = useState(0);
  const [tab, setTab] = useState<VisualTab>("visor");
  const p = VISUAL_PROJECTS[idx];

  return (
    <div className="flex min-w-0 flex-col">
      <CategoryPill tone="ember">VISUALIZACIÓN 3D / VR</CategoryPill>
      <div className="relative flex-1">
        <article className="flex h-full flex-col rounded-lg border border-ember/35 bg-gradient-to-b from-[#171610]/95 to-[#080d0b]/95 p-4 shadow-[0_14px_40px_rgb(0_0_0/0.65),inset_0_0_24px_rgb(242_169_59/0.05)] sm:p-5">
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2.5">
            <h3 className="font-display text-base font-bold tracking-[0.08em] text-bone sm:text-lg">DISEÑO &amp; 3D</h3>
            <Tabs
              tone="ember"
              active={tab}
              onChange={setTab}
              tabs={[
                ["visor", "RENDER / WIRE"],
                ["specs", "SPECS"],
                ["info", "META"],
              ] as const}
            />
          </div>

          <div className="relative h-[295px] overflow-hidden rounded-md border border-ember/25 bg-[#050908] sm:h-[315px]">
            {tab === "visor" && <CompareViewer key={p.id} project={p} />}
            {tab === "specs" && <Specs project={p} />}
            {tab === "info" && <Info project={p} />}
          </div>

          <div className="mt-3.5 flex flex-wrap gap-1.5 pr-16 sm:pr-20">
            <span className="rounded-[3px] border border-ember/30 bg-ember/8 px-2 py-0.5 font-mono text-[10px] tracking-wider text-ember-soft/90">
              {p.engine}
            </span>
            <span className="rounded-[3px] border border-steel-700 bg-void/50 px-2 py-0.5 font-mono text-[10px] tracking-wider text-fog">
              {p.category}
            </span>
          </div>

          <footer className="mt-3.5 flex items-center justify-between gap-3 border-t border-steel-700/80 pt-3.5 pr-16 sm:pr-20">
            <div className="min-w-0">
              <p className="font-display truncate text-xs font-bold tracking-[0.06em] text-ember-soft sm:text-sm">{p.title}</p>
              <p className="truncate text-xs text-fog">{p.resolution}</p>
            </div>
            <Pager count={VISUAL_PROJECTS.length} index={idx} onChange={setIdx} tone="ember" label="Proyecto 3D" />
          </footer>
        </article>
        <Fern side="right" />
      </div>
    </div>
  );
}

function CompareViewer({ project }: { project: VisualProject }) {
  const [pos, setPos] = useState(34);
  const hasWire = Boolean(project.wireImage);

  return (
    <div className="group relative h-full w-full select-none">
      {/* Render fotorrealista completo */}
      <img
        src={project.image}
        alt={`${project.title} — render final`}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Capa Wireframe recortada a la izquierda */}
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <img
          src={project.wireImage ?? project.image}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <span className="absolute top-2.5 left-2.5 rounded-[3px] border border-jade/40 bg-void/80 px-2 py-0.5 font-mono text-[10px] tracking-[0.14em] text-jade-soft backdrop-blur-xs">
          {hasWire ? "WIREFRAME MESH" : "CLAY PASS"}
        </span>
      </div>

      <span className="absolute top-2.5 right-2.5 rounded-[3px] border border-ember/40 bg-void/80 px-2 py-0.5 font-mono text-[10px] tracking-[0.14em] text-ember-soft backdrop-blur-xs">
        RENDER PBR
      </span>

      {/* Esquinas del visor técnico */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-2">
        <span className="absolute top-0 left-0 h-3.5 w-3.5 border-t border-l border-bone/50" />
        <span className="absolute top-0 right-0 h-3.5 w-3.5 border-t border-r border-bone/50" />
        <span className="absolute bottom-0 left-0 h-3.5 w-3.5 border-b border-l border-bone/50" />
        <span className="absolute right-0 bottom-0 h-3.5 w-3.5 border-r border-b border-bone/50" />
      </div>

      {/* Telemetría inferior estilo HUD del referente */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-3 bottom-2.5 flex items-center gap-2 rounded-[3px] bg-void/75 px-2 py-1 font-mono text-[9px] tracking-widest text-jade-soft backdrop-blur-xs"
      >
        <span>{project.polycount.split(" ")[0]}</span>
        <span className="h-1.5 w-14 overflow-hidden rounded-full bg-steel-800">
          <span className="block h-full w-4/5 bg-gradient-to-r from-jade to-ember" />
        </span>
      </div>

      {/* Divisor interactivo */}
      <div
        style={{ left: `${pos}%` }}
        className="pointer-events-none absolute inset-y-0 w-[1.5px] -translate-x-1/2 bg-ember-soft shadow-[0_0_12px_#f2a93b]"
      >
        <div className="absolute top-1/2 left-1/2 grid h-8 w-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-ember-soft bg-void/85 text-ember-soft shadow-[0_0_18px_rgb(242_169_59/0.55)]">
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
            <path d="M9 6 3 12l6 6zM15 6l6 6-6 6z" />
          </svg>
        </div>
      </div>

      <input
        type="range"
        min={4}
        max={96}
        value={pos}
        aria-label="Comparar malla wireframe y render final"
        onChange={(e) => setPos(Number(e.target.value))}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />

      <div className="pointer-events-none absolute bottom-2.5 left-3 rounded-[3px] bg-void/80 px-2 py-0.5 font-mono text-[9.5px] tracking-[0.13em] text-bone/75 transition group-hover:opacity-0">
        ◀ ARRASTRA EL DIVISOR ▶
      </div>
    </div>
  );
}

function Specs({ project }: { project: VisualProject }) {
  const rows = [
    ["MOTOR", project.engine],
    ["RESOLUCIÓN", project.resolution],
    ["GEOMETRÍA", project.polycount],
    ["TIEMPO / PIPELINE", project.renderTime],
  ];
  return (
    <div className="relative h-full">
      <img src={project.image} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-22 blur-[2px]" />
      <div className="relative grid h-full grid-cols-2 content-center gap-3 p-5">
        {rows.map(([k, v]) => (
          <div key={k} className="border-l-2 border-ember/75 bg-void/80 px-3.5 py-3 backdrop-blur-sm">
            <span className="block font-mono text-[10px] tracking-[0.2em] text-ember">{k}</span>
            <span className="mt-1 block text-xs font-semibold text-bone sm:text-sm">{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Info({ project }: { project: VisualProject }) {
  return (
    <div className="relative h-full">
      <img src={project.image} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-28" />
      <div className="absolute inset-0 bg-gradient-to-t from-void via-void/85 to-void/30" />
      <div className="relative flex h-full flex-col justify-end p-6">
        <span className="font-mono text-[11px] tracking-[0.2em] text-ember">{project.category}</span>
        <p className="mt-2.5 max-w-md text-sm leading-relaxed text-bone/90 sm:text-[15px]">{project.description}</p>
      </div>
    </div>
  );
}
